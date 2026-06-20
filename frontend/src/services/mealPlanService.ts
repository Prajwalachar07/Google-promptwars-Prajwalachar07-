import { MealPlanResponse, UserFormData } from "../types/mealPlan.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function generateMealPlan(data: UserFormData): Promise<MealPlanResponse> {
  const payload = {
    ...data,
    allergies: data.allergies || null,
  };

  const response = await fetch(`${API_BASE_URL}/api/v1/generate-plan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(errorData.detail || `HTTP ${response.status}`);
  }

  return response.json();
}
