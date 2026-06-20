import React from "react";
import { BudgetSummary, Substitution } from "../types/mealPlan.types";

interface BudgetCardProps {
  budget: BudgetSummary;
  substitutions: Substitution[];
  userBudget: number;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({ budget, substitutions, userBudget }) => {
  const usedPercent = Math.min((budget.total_estimated_cost_inr / userBudget) * 100, 100);

  return (
    <div className="glass-card">
      <div className="section-header">
        <div className="section-icon">💰</div>
        <div>
          <h2 className="section-title">Budget Summary</h2>
          <p className="section-subtitle">Daily budget: ₹{userBudget}</p>
        </div>
      </div>

      <div className={`budget-status ${budget.is_within_budget ? "budget-ok" : "budget-over"}`}>
        <span className="budget-status-icon">{budget.is_within_budget ? "✅" : "⚠️"}</span>
        <div>
          <p className="budget-status-title">{budget.is_within_budget ? "Within Budget!" : "Slightly Over Budget"}</p>
          <p className="budget-status-amount">₹{budget.total_estimated_cost_inr} estimated total</p>
        </div>
      </div>

      <div className="budget-bar-container">
        <div className="budget-bar">
          <div
            className={`budget-bar-fill ${usedPercent > 100 ? "bar-over" : "bar-ok"}`}
            style={{ width: `${usedPercent}%` }}
            role="progressbar"
            aria-valuenow={budget.total_estimated_cost_inr}
            aria-valuemax={userBudget}
          />
        </div>
        <span className="budget-bar-label">{Math.round(usedPercent)}% of budget used</span>
      </div>

      <div className="budget-breakdown">
        {Object.entries(budget.breakdown).map(([meal, cost]) => (
          <div key={meal} className="budget-row">
            <span className="budget-meal">{meal}</span>
            <div className="budget-meal-bar">
              <div className="budget-meal-fill" style={{ width: `${(cost / budget.total_estimated_cost_inr) * 100}%` }} />
            </div>
            <span className="budget-meal-cost">₹{cost}</span>
          </div>
        ))}
      </div>

      {budget.savings_tips.length > 0 && (
        <div className="savings-tips">
          <h3 className="tips-title">💡 Money Saving Tips</h3>
          <ul className="tips-list">
            {budget.savings_tips.map((tip, i) => <li key={i} className="tip-item">{tip}</li>)}
          </ul>
        </div>
      )}

      {substitutions.length > 0 && (
        <div className="substitutions">
          <h3 className="tips-title">🔄 Ingredient Swaps</h3>
          <div className="substitutions-grid">
            {substitutions.map((sub, i) => (
              <div key={i} className="substitution-card">
                <div className="sub-from">{sub.original_ingredient}</div>
                <div className="sub-arrow">→</div>
                <div className="sub-to">{sub.substitute}</div>
                <p className="sub-reason">{sub.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
