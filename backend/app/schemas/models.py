from pydantic import BaseModel, Field
from typing import Optional


# ─── Request ──────────────────────────────────────────────────────────────────

class UserInput(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    diet_preference: str = Field(..., description="vegetarian / vegan / non-vegetarian / eggetarian")
    budget_inr: int = Field(..., ge=50, le=2000, description="Daily budget in INR")
    cooking_time_mins: int = Field(..., ge=10, le=180, description="Available cooking time in minutes")
    pantry_items: list[str] = Field(default_factory=list, description="Ingredients already at home")
    allergies: Optional[str] = Field(None, description="Optional allergy information")


# ─── Meal Models ──────────────────────────────────────────────────────────────

class Meal(BaseModel):
    name: str
    description: str
    ingredients: list[str]
    steps: list[str]
    duration_mins: int
    estimated_cost_inr: int


# ─── Grocery Models ───────────────────────────────────────────────────────────

class GroceryItem(BaseModel):
    item: str
    quantity: str
    approximate_cost_inr: int


# ─── Substitution Models ──────────────────────────────────────────────────────

class Substitution(BaseModel):
    original_ingredient: str
    substitute: str
    reason: str


# ─── Budget Models ────────────────────────────────────────────────────────────

class BudgetSummary(BaseModel):
    total_estimated_cost_inr: int
    breakdown: dict[str, int]  # e.g. {"Breakfast": 60, "Lunch": 90, "Dinner": 80}
    is_within_budget: bool
    savings_tips: list[str]


# ─── Timeline Models ──────────────────────────────────────────────────────────

class TimelineEntry(BaseModel):
    time_slot: str  # e.g. "7:00 AM"
    task: str
    duration_mins: int


# ─── Full Response ────────────────────────────────────────────────────────────

class MealPlanResponse(BaseModel):
    breakfast: Meal
    lunch: Meal
    dinner: Meal
    grocery_list: list[GroceryItem]
    substitutions: list[Substitution]
    budget_summary: BudgetSummary
    cooking_timeline: list[TimelineEntry]
    personalized_tip: str


class ErrorResponse(BaseModel):
    detail: str
