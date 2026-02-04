import React from "react";

export default function StatCard({ label, value }) {
  return (
    <div className="card">
      <div className="kpi">
        <div className="kpi-title">{label}</div>
        <div className="kpi-value">{value}</div>
      </div>
    </div>
  );
}
