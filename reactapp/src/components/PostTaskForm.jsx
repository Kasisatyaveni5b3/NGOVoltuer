import React, { useState } from "react";

export default function PostTaskForm({ onNavigate }) {
  const [admin, setAdmin] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!admin || !title || !desc) return;

    fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ admin, title, description: desc }),
      headers: { "Content-Type": "application/json" },
    }).then(() => {
      alert("Task Posted!");
      onNavigate("tasks");
    });
  };

  return (
    <div>
      <h1>Post a New Volunteer Task</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="NGO Admin Name"
          value={admin}
          onChange={(e) => setAdmin(e.target.value)}
        />
        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Task Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button type="submit">Post Task</button>
      </form>
      <button onClick={() => onNavigate("tasks")}>Back</button>
    </div>
  );
}
