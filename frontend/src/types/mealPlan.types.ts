// ─── Meal Models ──────────────────────────────────────────────────────────────

export interface Meal {
  name: string;
  description: string;
  ingredients: string[];
  steps: string[];
  duration_mins: number;
  estimated_cost_inr: number;
}

// ─── Grocery Models ───────────────────────────────────────────────────────────

export interface GroceryItem {
  item: string;
  quantity: string;
  approximate_cost_inr: number;
}

// ─── Substitution Models ──────────────────────────────────────────────────────

export interface Substitution {
  original_ingredient: string;
  substitute: string;
  reason: string;
}

// ─── Budget Models ────────────────────────────────────────────────────────────

export interface BudgetSummary {
  total_estimated_cost_inr: number;
  breakdown: Record<string, number>;
  is_within_budget: boolean;
  savings_tips: string[];
}

// ─── Timeline Models ──────────────────────────────────────────────────────────

export interface TimelineEntry {
  time_slot: string;
  task: string;
  duration_mins: number;
}

// ─── Full Response ────────────────────────────────────────────────────────────

export interface MealPlanResponse {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  grocery_list: GroceryItem[];
  substitutions: Substitution[];
  budget_summary: BudgetSummary;
  cooking_timeline: TimelineEntry[];
  personalized_tip: string;
}

// ─── Form Input ───────────────────────────────────────────────────────────────

export interface UserFormData {
  name: string;
  diet_preference: string;
  budget_inr: number;
  cooking_time_mins: number;
  pantry_items: string[];
  allergies: string;
}
