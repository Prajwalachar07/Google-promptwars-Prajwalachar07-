import React, { useState } from "react";
import { GroceryItem } from "../types/mealPlan.types";

export const GroceryList: React.FC<{ items: GroceryItem[] }> = ({ items }) => {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  const total = items.reduce((s, i) => s + i.approximate_cost_inr, 0);

  return (
    <div className="glass-card">
      <div className="section-header">
        <div className="section-icon">🛒</div>
        <div>
          <h2 className="section-title">Grocery List</h2>
          <p className="section-subtitle">{items.length} items · ~₹{total} total</p>
        </div>
      </div>

      {checked.size > 0 && (
        <div className="grocery-progress">
          <div className="grocery-progress-bar">
            <div className="grocery-progress-fill" style={{ width: `${(checked.size / items.length) * 100}%` }} />
          </div>
          <span className="grocery-progress-text">{checked.size}/{items.length} items picked</span>
        </div>
      )}

      <ul className="grocery-list" role="list">
        {items.map((item, i) => (
          <li
            key={i}
            className={`grocery-item ${checked.has(i) ? "grocery-item-checked" : ""}`}
            onClick={() => toggle(i)}
            role="listitem"
          >
            <div
              className={`grocery-checkbox ${checked.has(i) ? "checkbox-checked" : ""}`}
              role="checkbox"
              aria-checked={checked.has(i)}
              tabIndex={0}
              onKeyDown={(e) => e.key === " " && toggle(i)}
            >
              {checked.has(i) && <span>✓</span>}
            </div>
            <div className="grocery-item-info">
              <span className="grocery-item-name">{item.item}</span>
              <span className="grocery-item-qty">{item.quantity}</span>
            </div>
            <span className="grocery-item-cost">₹{item.approximate_cost_inr}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
