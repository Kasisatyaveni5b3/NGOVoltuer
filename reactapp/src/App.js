import React, { useState } from "react";
import TaskBoard from "./components/TaskBoard";
import PostTaskForm from "./components/PostTaskForm";
import BadgeDashboard from "./components/BadgeDashboard";

export default function App() {
  const [view, setView] = useState("tasks");

  return (
    <div>
      {view === "tasks" && (
        <div>
          <TaskBoard onNavigate={setView} />
        </div>
      )}
      {view === "post" && <PostTaskForm onNavigate={setView} />}
      {view === "badges" && <BadgeDashboard onNavigate={setView} />}
    </div>
  );
}
