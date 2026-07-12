const STATUS_STYLES = {
  pending: "bg-gray-100 text-gray-700",
  in_progress: "bg-yellow-100 text-yellow-700",
  done: "bg-green-100 text-green-700",
};

export default function TaskItem({ task, onToggleDone, onDelete }) {
  const isDone = task.status === "done";

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <div className="flex-1">
        <p className={`font-medium ${isDone ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-sm text-gray-500">{task.description}</p>
        )}
      </div>

      <span
        className={`text-xs px-2 py-1 rounded-full mr-3 ${STATUS_STYLES[task.status] || STATUS_STYLES.pending}`}
      >
        {task.status.replace("_", " ")}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggleDone(task)}
          className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded"
        >
          {isDone ? "Undo" : "Done"}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
