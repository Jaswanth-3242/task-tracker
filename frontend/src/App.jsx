import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { createTask } from "./api";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  async function handleTaskCreated(task) {
    await createTask(task);
    // bump the key to trigger TaskList to refetch
    setRefreshKey((k) => k + 1);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Task Tracker</h1>
        <TaskForm onTaskCreated={handleTaskCreated} />
        <TaskList refreshKey={refreshKey} />
      </div>
    </div>
  );
}
