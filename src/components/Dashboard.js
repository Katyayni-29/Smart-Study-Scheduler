import React from "react";

function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const today = new Date().toISOString().split("T")[0];

  const overdue = tasks.filter(
    (t) => !t.completed && t.date < today
  ).length;

  const highPriority = tasks.filter(
    (t) => !t.completed && t.priority === "High"
  ).length;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="dashboard">
      <h3>📊 Productivity Dashboard</h3>

      <p><b>Progress:</b> {progress}%</p>

      <div style={{ background: "#e5e7eb", borderRadius: "8px", overflow: "hidden", marginBottom: "12px" }}>
        <div
          style={{
            width: `${progress}%`,
            height: "10px",
            background: "#4f46e5"
          }}
        />
      </div>

      <p>✅ Completed: {completed}</p>
      <p>⏳ Pending: {pending}</p>
      <p>🔥 High Priority Left: {highPriority}</p>
      <p>⚠️ Overdue Tasks: {overdue}</p>
    </div>
  );
}

export default Dashboard;