import React, { useState } from "react";

export default function BadgeDashboard({ onNavigate }) {
  const [name, setName] = useState("");
  const [contributions, setContributions] = useState([]);

  const loadBadges = () => {
    fetch(`/api/contributions?name=${encodeURIComponent(name)}`)
      .then((res) => res.json())
      .then((data) => setContributions(Array.isArray(data) ? data : []))
      .catch(() => setContributions([]));
  };

  return (
    <div>
      <h1>Your Volunteering Badges</h1>
      <input
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={loadBadges}>Load</button>
      <ul>
        {contributions.map((c) => (
          <li key={c.id || c.title}>
            {c.title} — {c.status}
          </li>
        ))}
      </ul>
      <button onClick={() => onNavigate("tasks")}>Back</button>
    </div>
  );
}
