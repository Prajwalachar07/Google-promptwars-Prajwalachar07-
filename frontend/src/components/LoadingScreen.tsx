import React from "react";

const STEPS = [
  { emoji: "🥘", text: "Analyzing your pantry..." },
  { emoji: "🧑‍🍳", text: "Crafting your meal plan..." },
  { emoji: "🛒", text: "Building grocery list..." },
  { emoji: "💰", text: "Calculating budget..." },
  { emoji: "⏰", text: "Creating cooking timeline..." },
];

export const LoadingScreen: React.FC = () => (
  <div className="loading-screen" role="status" aria-live="polite" aria-label="Generating your cooking plan">
    <div className="loading-content">
      <div className="chef-animation">
        <span className="chef-emoji">🍳</span>
        <div className="chef-ring" />
        <div className="chef-ring chef-ring-2" />
      </div>
      <h2 className="loading-title">Cooking up your plan...</h2>
      <p className="loading-subtitle">Our AI chef is crafting a personalized plan just for you</p>
      <div className="loading-steps">
        {STEPS.map((step, i) => (
          <div key={step.text} className="loading-step" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="step-emoji">{step.emoji}</span>
            <span className="step-text">{step.text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
