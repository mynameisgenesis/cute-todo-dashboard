export default function TaskCard({ task, onMove }) {
  const PRIORITY_COLORS = {
    high: "#ef4444",
    medium: "#f59e0b",
    low: "#10b981",
  };
  const nextStatus = { todo: "in_progress", in_progress: "done", done: "todo" };

  return (
    <div className={`task-card priority-${task.priority}`}>
      <p className="task-title">{task.title}</p>
      <div className="task-footer">
        <span className={`priority-badge ${task.priority}`}>
          ● {task.priority}
        </span>
        <button
          className="btn-move"
          onClick={() => onMove(nextStatus[task.status])}
        >
          Move →
        </button>
      </div>
    </div>
  );
}
