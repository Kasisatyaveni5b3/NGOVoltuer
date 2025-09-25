import React, { useState } from "react";

export default function TaskBoard({ onNavigate }) {
  const [tasks, setTasks] = useState([]);

  const loadTasks = () => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(Array.isArray(data) ? data : []))
      .catch(() => setTasks([]));
  };

  return (
    <div>
      <h1>Available Volunteer Tasks</h1>
      <button onClick={() => onNavigate("post")}>Post Task</button>
      <button onClick={() => onNavigate("badges")}>My Badges</button>
      <button onClick={loadTasks}>Refresh Tasks</button>
      <ul>
        {tasks.map((t) => (
          <li key={t.id || t.title}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}
