import { useState } from "react";
import { UserForm } from "./components/UserForm";
import { LoadingScreen } from "./components/LoadingScreen";
import { Dashboard } from "./components/Dashboard";
import { generateMealPlan } from "./services/mealPlanService";
import { MealPlanResponse, UserFormData } from "./types/mealPlan.types";

type AppState = "form" | "loading" | "dashboard";

export default function App() {
  const [appState, setAppState] = useState<AppState>("form");
  const [plan, setPlan] = useState<MealPlanResponse | null>(null);
  const [currentUser, setCurrentUser] = useState<UserFormData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: UserFormData) => {
    setError(null);
    setCurrentUser(data);
    setAppState("loading");

    try {
      const result = await generateMealPlan(data);
      setPlan(result);
      setAppState("dashboard");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      setAppState("form");
    }
  };

  const handleReset = () => {
    setPlan(null);
    setCurrentUser(null);
    setError(null);
    setAppState("form");
  };

  return (
    <div className="app-root">
      {/* Background decorations */}
      <div className="bg-decoration" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      {appState === "loading" && <LoadingScreen />}

      {appState !== "loading" && (
        <main className="app-main">
          {appState === "form" && (
            <div className="form-page">
              {/* Brand Header */}
              <div className="brand-header">
                <div className="brand-logo" aria-hidden="true">🍳</div>
                <div>
                  <h1 className="brand-name">CookMate AI</h1>
                  <p className="brand-tagline">Your personal Indian cooking companion</p>
                </div>
              </div>

              {/* Error Banner */}
              {error && (
                <div
                  className="error-banner"
                  role="alert"
                  aria-live="assertive"
                  id="error-message"
                >
                  <span className="error-icon">⚠️</span>
                  <div>
                    <p className="error-title">Something went wrong</p>
                    <p className="error-detail">{error}</p>
                  </div>
                  <button
                    onClick={() => setError(null)}
                    className="error-dismiss"
                    aria-label="Dismiss error"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Form Card */}
              <div className="form-card glass-card">
                <h2 className="form-heading">Tell me about yourself</h2>
                <p className="form-subheading">
                  I'll create a personalized cooking plan tailored just for you
                </p>
                <UserForm onSubmit={handleSubmit} isLoading={false} />
              </div>

              {/* Features Footer */}
              <div className="features-row" aria-label="App features">
                {[
                  { icon: "🥘", text: "3 Meals Planned" },
                  { icon: "🛒", text: "Smart Grocery List" },
                  { icon: "💰", text: "Budget Optimized" },
                  { icon: "⏰", text: "Cooking Timeline" },
                ].map((f) => (
                  <div key={f.text} className="feature-chip">
                    <span>{f.icon}</span>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {appState === "dashboard" && plan && currentUser && (
            <Dashboard plan={plan} user={currentUser} onReset={handleReset} />
          )}
        </main>
      )}
    </div>
  );
}
