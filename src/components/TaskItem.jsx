import React from "react";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div style={{ display: "flex", gap: "10px", margin: "10px 0", alignItems: "center" }}>
      <span> {task.text} </span>

      <button onClick={() => toggleTask(task.id)}>
        {task.completed ? "Completed ✅" : "Mark as Complete"}
      </button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>

    </div>
  );
}

export default TaskItem;