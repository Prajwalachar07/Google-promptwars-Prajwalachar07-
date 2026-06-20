import React, { useState } from "react";
import { UserFormData } from "../types/mealPlan.types";

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
  isLoading: boolean;
}

const DIET_OPTIONS = [
  { value: "vegetarian", label: "🥗 Vegetarian" },
  { value: "vegan", label: "🌱 Vegan" },
  { value: "eggetarian", label: "🥚 Eggetarian" },
  { value: "non-vegetarian", label: "🍗 Non-Veg" },
];

const TIME_OPTIONS = [
  { value: 20, label: "20 mins" },
  { value: 30, label: "30 mins" },
  { value: 45, label: "45 mins" },
  { value: 60, label: "1 hour" },
  { value: 90, label: "1.5 hrs" },
  { value: 120, label: "2 hours" },
];

export const UserForm: React.FC<UserFormProps> = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState<UserFormData>({
    name: "",
    diet_preference: "vegetarian",
    budget_inr: 300,
    cooking_time_mins: 45,
    pantry_items: [],
    allergies: "",
  });
  const [pantryInput, setPantryInput] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof UserFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof UserFormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (form.budget_inr < 50) newErrors.budget_inr = "Budget must be at least ₹50";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  const addPantryItem = () => {
    const item = pantryInput.trim();
    if (item && !form.pantry_items.includes(item)) {
      setForm((f) => ({ ...f, pantry_items: [...f.pantry_items, item] }));
      setPantryInput("");
    }
  };

  const removePantryItem = (item: string) => {
    setForm((f) => ({ ...f, pantry_items: f.pantry_items.filter((i) => i !== item) }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" id="meal-plan-form">
      {/* Name */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">Your Name</label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Priya"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className={`form-input ${errors.name ? "border-red" : ""}`}
        />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      {/* Diet */}
      <div className="form-group">
        <label className="form-label">Diet Preference</label>
        <div className="diet-grid">
          {DIET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm((f) => ({ ...f, diet_preference: opt.value }))}
              className={`diet-btn ${form.diet_preference === opt.value ? "diet-btn-active" : ""}`}
              aria-pressed={form.diet_preference === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="form-group">
        <label htmlFor="budget" className="form-label">
          <span>Daily Budget</span>
          <span className="budget-value">₹{form.budget_inr}</span>
        </label>
        <input
          id="budget"
          type="range"
          min={50}
          max={1000}
          step={25}
          value={form.budget_inr}
          onChange={(e) => setForm((f) => ({ ...f, budget_inr: Number(e.target.value) }))}
          className="slider"
        />
        <div className="slider-labels">
          <span>₹50</span><span>₹1000</span>
        </div>
      </div>

      {/* Cooking Time */}
      <div className="form-group">
        <label className="form-label">Available Cooking Time</label>
        <div className="time-grid">
          {TIME_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm((f) => ({ ...f, cooking_time_mins: opt.value }))}
              className={`time-btn ${form.cooking_time_mins === opt.value ? "time-btn-active" : ""}`}
              aria-pressed={form.cooking_time_mins === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pantry */}
      <div className="form-group">
        <label htmlFor="pantry" className="form-label">
          Pantry Ingredients <span className="label-optional">(optional)</span>
        </label>
        <div className="pantry-input-row">
          <input
            id="pantry"
            type="text"
            placeholder="e.g. dal, rice, onion..."
            value={pantryInput}
            onChange={(e) => setPantryInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addPantryItem(); } }}
            className="form-input"
          />
          <button type="button" onClick={addPantryItem} className="btn-secondary" aria-label="Add item">
            Add
          </button>
        </div>
        {form.pantry_items.length > 0 && (
          <div className="pantry-tags">
            {form.pantry_items.map((item) => (
              <span key={item} className="pantry-tag">
                {item}
                <button
                  type="button"
                  onClick={() => removePantryItem(item)}
                  className="pantry-tag-remove"
                  aria-label={`Remove ${item}`}
                >×</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Allergies */}
      <div className="form-group">
        <label htmlFor="allergies" className="form-label">
          Allergies <span className="label-optional">(optional)</span>
        </label>
        <input
          id="allergies"
          type="text"
          placeholder="e.g. peanuts, gluten, dairy..."
          value={form.allergies}
          onChange={(e) => setForm((f) => ({ ...f, allergies: e.target.value }))}
          className="form-input"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary btn-full"
        id="generate-btn"
      >
        {isLoading
          ? <span className="btn-loading"><span className="spinner" /> Generating your plan...</span>
          : "🍳 Generate My Cooking Plan"
        }
      </button>
    </form>
  );
};
