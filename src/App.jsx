import { useQuery, useMutation } from "@apollo/client/react";
import { GET_TASKS, UPDATE_STATUS, CREATE_TASK } from "./queries";
import { useState } from "react";
import TaskCard from "./components/TaskCard";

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
      <div className="dashboard-header">
        <h1>Task Dashboard</h1>
      </div>

      <div className="add-task-bar">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New task title..."
          style={{ padding: "8px", flex: 1 }}
        />
        <button className="btn-add" onClick={handleAdd}>
          Add Task
        </button>
      </div>

      {/* Kanban columns */}
      <div className="kanban-board">
        {STATUS_COLUMNS.map((status) => (
          <div key={status} className="kanban-column">
            <div className="column-header">
              <span className={`column-title ${status}`}>
                {status.replace("_", " ")}
              </span>
              <span className="column-badge">
                {tasksByStatus(status).length}
              </span>
            </div>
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
