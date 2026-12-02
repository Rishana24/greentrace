import React from 'react';

export default function ActivityCategoryCard({ category, totalCo2 }) {
  return (
    <div className="activity-category-card">
      <h3>{category}</h3>
      <p>{Number(totalCo2 ?? 0).toFixed(2)} kg CO2e</p>
    </div>
  );
}
