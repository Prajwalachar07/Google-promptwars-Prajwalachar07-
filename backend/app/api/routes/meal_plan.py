from fastapi import APIRouter, HTTPException, Depends
from app.schemas.models import UserInput, MealPlanResponse
from app.services.gemini_service import GeminiService, get_gemini_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1", tags=["Meal Plan"])


@router.post(
    "/generate-plan",
    response_model=MealPlanResponse,
    summary="Generate a personalized cooking plan",
    description="Takes user preferences and returns a full day meal plan with grocery list, budget summary, and cooking timeline.",
)
async def generate_meal_plan(
    user_input: UserInput,
    gemini: GeminiService = Depends(get_gemini_service),
) -> MealPlanResponse:
    try:
        plan = await gemini.generate_meal_plan(user_input)
        return plan
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        logger.exception("Unexpected error generating meal plan")
        raise HTTPException(status_code=500, detail="An unexpected error occurred.")


@router.get("/health", summary="Health check")
async def health_check():
    return {"status": "ok", "service": "CookMate AI"}
