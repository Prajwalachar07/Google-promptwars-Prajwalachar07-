import React from "react";
import { TimelineEntry } from "../types/mealPlan.types";

export const CookingTimeline: React.FC<{ entries: TimelineEntry[] }> = ({ entries }) => {
  const total = entries.reduce((s, e) => s + e.duration_mins, 0);

  return (
    <div className="glass-card">
      <div className="section-header">
        <div className="section-icon">⏰</div>
        <div>
          <h2 className="section-title">Cooking Timeline</h2>
          <p className="section-subtitle">Total active time: {total} mins</p>
        </div>
      </div>

      <div className="timeline" role="list">
        {entries.map((entry, i) => (
          <div key={i} className="timeline-item" role="listitem">
            <div className="timeline-time">{entry.time_slot}</div>
            <div className="timeline-track">
              <div className="timeline-dot" />
              {i < entries.length - 1 && <div className="timeline-line" />}
            </div>
            <div className="timeline-content">
              <p className="timeline-task">{entry.task}</p>
              <span className="timeline-duration">⏱ {entry.duration_mins} mins</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
