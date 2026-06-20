import json
import logging
import time
from google import genai
from google.genai import types

from app.core.config import get_settings
from app.schemas.models import MealPlanResponse, UserInput
from app.services.prompt_builder import build_meal_plan_prompt

logger = logging.getLogger(__name__)

# Model fallback chain — try each in order if previous is overloaded
MODEL_CHAIN = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
]


class GeminiService:
    def __init__(self):
        settings = get_settings()
        self.client = genai.Client(api_key=settings.gemini_api_key)

    async def generate_meal_plan(self, user_input: UserInput) -> MealPlanResponse:
        prompt = build_meal_plan_prompt(user_input)
        last_error: Exception | None = None

        for model in MODEL_CHAIN:
            for attempt in range(2):  # 2 retries per model
                try:
                    logger.info("Trying model=%s attempt=%d", model, attempt + 1)
                    response = self.client.models.generate_content(
                        model=model,
                        contents=prompt,
                        config=types.GenerateContentConfig(
                            temperature=0.7,
                            max_output_tokens=4096,
                            response_mime_type="application/json",
                        ),
                    )

                    raw_text = response.text.strip()

                    # Safety: strip accidental markdown fences
                    if raw_text.startswith("```"):
                        raw_text = raw_text.split("```")[1]
                        if raw_text.startswith("json"):
                            raw_text = raw_text[4:]

                    data = json.loads(raw_text)
                    logger.info("Success with model=%s", model)
                    return MealPlanResponse(**data)

                except json.JSONDecodeError as e:
                    logger.error("Invalid JSON from model=%s: %s", model, e)
                    raise ValueError("AI returned an invalid response. Please try again.")

                except Exception as e:
                    last_error = e
                    err_str = str(e)
                    # Only retry on overload/unavailable errors
                    if "503" in err_str or "UNAVAILABLE" in err_str or "429" in err_str:
                        wait = 2 + attempt * 3
                        logger.warning(
                            "Model %s overloaded (attempt %d), waiting %ds: %s",
                            model, attempt + 1, wait, err_str[:100]
                        )
                        time.sleep(wait)
                        continue
                    else:
                        # Non-retriable error — fail immediately
                        logger.error("Non-retriable error from model=%s: %s", model, err_str)
                        raise RuntimeError(f"AI service error: {err_str}")

        # All models and retries exhausted
        logger.error("All models failed. Last error: %s", last_error)
        raise RuntimeError(
            "The AI service is currently very busy. Please wait a moment and try again."
        )


# Singleton instance
_gemini_service: GeminiService | None = None


def get_gemini_service() -> GeminiService:
    global _gemini_service
    if _gemini_service is None:
        _gemini_service = GeminiService()
    return _gemini_service
