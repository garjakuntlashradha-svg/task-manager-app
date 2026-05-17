function TaskCard({ id, title, status, deleteTask, completeTask }) {
  return (
    <div className="task-card">
      <h3>{title}</h3>

      <p className={status === "Completed" ? "completed" : "pending"}>
        Status: {status}
      </p>

      <button onClick={() => completeTask(id)}>Complete</button>
      <button onClick={() => deleteTask(id)}>Delete</button>
    </div>
  );
}

export default TaskCard;