import { useEffect, useState } from "react";
import { fetchTasks, updateTask, deleteTask } from "../api";
import TaskItem from "./TaskItem";

export default function TaskList({ refreshKey }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadTasks() {
    setLoading(true);
    try {
      const data = await fetchTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, [refreshKey]);

  async function handleToggleDone(task) {
    const newStatus = task.status === "done" ? "pending" : "done";
    const updated = await updateTask(task.id, { status: newStatus });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  if (loading) return <p className="text-gray-500">Loading tasks...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (tasks.length === 0) return <p className="text-gray-500">No tasks yet — add one above.</p>;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleDone={handleToggleDone}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
