import { useQuery, useMutation } from "@apollo/client/react";
import { GET_TASKS, UPDATE_STATUS, CREATE_TASK } from "./queries";
import { useState } from "react";

const STATUS_COLUMNS = ["todo", "in_progress", "done"];

export default function App() {
  const { data, loading, error } = useQuery(GET_TASKS);
  const [updateStatus] = useMutation(UPDATE_STATUS, {
    refetchQueries: [GET_TASKS], // re-fetch tasks after mutation
  });
  const [createTask] = useMutation(CREATE_TASK, {
    refetchQueries: [GET_TASKS],
  });
  const [newTitle, setNewTitle] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const tasksByStatus = (status) =>
    data.tasks.filter((t) => t.status === status);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    createTask({ variables: { title: newTitle, priority: "medium" } });
    setNewTitle("");
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Task Dashboard</h1>

      {/* Add task */}
      <div style={{ marginBottom: "2rem", display: "flex", gap: "8px" }}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New task title..."
          style={{ padding: "8px", flex: 1 }}
        />
        <button onClick={handleAdd}>Add Task</button>
      </div>

      {/* Kanban columns */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "1rem",
        }}
      >
        {STATUS_COLUMNS.map((status) => (
          <div
            key={status}
            style={{
              background: "#f5f5f5",
              padding: "1rem",
              borderRadius: "8px",
            }}
          >
            <h3 style={{ textTransform: "capitalize", marginTop: 0 }}>
              {status.replace("_", " ")}
            </h3>
            {tasksByStatus(status).map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onMove={(newStatus) =>
                  updateStatus({
                    variables: { id: task.id, status: newStatus },
                  })
                }
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskCard({ task, onMove }) {
  const PRIORITY_COLORS = {
    high: "#ef4444",
    medium: "#f59e0b",
    low: "#10b981",
  };
  const nextStatus = { todo: "in_progress", in_progress: "done", done: "todo" };

  return (
    <div
      style={{
        background: "white",
        padding: "12px",
        borderRadius: "6px",
        marginBottom: "8px",
      }}
    >
      <p style={{ margin: "0 0 8px", fontWeight: 500 }}>{task.title}</p>
      <span style={{ color: PRIORITY_COLORS[task.priority], fontSize: "12px" }}>
        ● {task.priority}
      </span>
      <button
        onClick={() => onMove(nextStatus[task.status])}
        style={{ float: "right", fontSize: "12px" }}
      >
        Move →
      </button>
    </div>
  );
}
