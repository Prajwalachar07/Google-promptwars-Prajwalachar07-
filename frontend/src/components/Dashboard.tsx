import React, { useState } from "react";
import { MealPlanResponse, UserFormData } from "../types/mealPlan.types";
import { MealCard } from "./MealCard";
import { GroceryList } from "./GroceryList";
import { CookingTimeline } from "./CookingTimeline";
import { BudgetCard } from "./BudgetCard";

interface DashboardProps {
  plan: MealPlanResponse;
  user: UserFormData;
  onReset: () => void;
}

type TabId = "meals" | "grocery" | "timeline" | "budget";

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "meals", label: "Meals", icon: "🍽️" },
  { id: "grocery", label: "Grocery", icon: "🛒" },
  { id: "timeline", label: "Timeline", icon: "⏰" },
  { id: "budget", label: "Budget", icon: "💰" },
];

export const Dashboard: React.FC<DashboardProps> = ({ plan, user, onReset }) => {
  const [activeTab, setActiveTab] = useState<TabId>("meals");

  return (
    <div className="dashboard" role="main">
      <div className="dashboard-header">
        <div className="dashboard-hero">
          <div className="hero-greeting">
            <span className="hero-wave">👋</span>
            <div>
              <h1 className="hero-title">Hey {user.name}! Your plan is ready.</h1>
              <p className="hero-subtitle">
                {user.diet_preference} · ₹{user.budget_inr} budget · {user.cooking_time_mins} mins
              </p>
            </div>
          </div>
          <button onClick={onReset} className="btn-outline" id="new-plan-btn">
            🔄 New Plan
          </button>
        </div>

        <div className="tip-banner" role="note">
          <span className="tip-icon">💡</span>
          <p className="tip-text">{plan.personalized_tip}</p>
        </div>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? "tab-btn-active" : ""}`}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="tab-content">
        <div id="panel-meals" role="tabpanel" aria-labelledby="tab-meals" hidden={activeTab !== "meals"}>
          {activeTab === "meals" && (
            <div className="meals-grid">
              <MealCard meal={plan.breakfast} type="breakfast" />
              <MealCard meal={plan.lunch} type="lunch" />
              <MealCard meal={plan.dinner} type="dinner" />
            </div>
          )}
        </div>
        <div id="panel-grocery" role="tabpanel" aria-labelledby="tab-grocery" hidden={activeTab !== "grocery"}>
          {activeTab === "grocery" && <GroceryList items={plan.grocery_list} />}
        </div>
        <div id="panel-timeline" role="tabpanel" aria-labelledby="tab-timeline" hidden={activeTab !== "timeline"}>
          {activeTab === "timeline" && <CookingTimeline entries={plan.cooking_timeline} />}
        </div>
        <div id="panel-budget" role="tabpanel" aria-labelledby="tab-budget" hidden={activeTab !== "budget"}>
          {activeTab === "budget" && (
            <BudgetCard budget={plan.budget_summary} substitutions={plan.substitutions} userBudget={user.budget_inr} />
          )}
        </div>
      </div>
    </div>
  );
};
