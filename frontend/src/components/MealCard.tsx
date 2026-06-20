import React, { useState } from "react";
import { Meal } from "../types/mealPlan.types";

interface MealCardProps {
  meal: Meal;
  type: "breakfast" | "lunch" | "dinner";
}

const MEAL_META = {
  breakfast: { emoji: "🌅", label: "Breakfast", accent: "meal-breakfast" },
  lunch:     { emoji: "☀️",  label: "Lunch",     accent: "meal-lunch"     },
  dinner:    { emoji: "🌙", label: "Dinner",    accent: "meal-dinner"    },
};

export const MealCard: React.FC<MealCardProps> = ({ meal, type }) => {
  const [expanded, setExpanded] = useState(false);
  const meta = MEAL_META[type];

  return (
    <div className={`glass-card meal-card ${meta.accent}`}>
      <div className="meal-header">
        <div className="meal-badge">
          <span className="meal-emoji">{meta.emoji}</span>
          <span className="meal-type-label">{meta.label}</span>
        </div>
        <div className="meal-meta-right">
          <span className="meal-duration">⏱ {meal.duration_mins} mins</span>
          <span className="meal-cost">₹{meal.estimated_cost_inr}</span>
        </div>
      </div>

      <h3 className="meal-name">{meal.name}</h3>
      <p className="meal-description">{meal.description}</p>

      <div className="ingredients-grid">
        {meal.ingredients.slice(0, expanded ? undefined : 4).map((ing, i) => (
          <span key={i} className="ingredient-tag">{ing}</span>
        ))}
        {!expanded && meal.ingredients.length > 4 && (
          <span className="ingredient-tag ingredient-more">+{meal.ingredients.length - 4} more</span>
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="meal-expand-btn"
        aria-expanded={expanded}
      >
        {expanded ? "▲ Hide Steps" : "▼ View Cooking Steps"}
      </button>

      {expanded && (
        <ol className="cooking-steps" aria-label="Cooking steps">
          {meal.steps.map((step, i) => (
            <li key={i} className="cooking-step">
              <span className="step-number">{i + 1}</span>
              <span className="step-text">{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
