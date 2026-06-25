import React, { useState, useEffect } from "react";

// Reusable form: works for BOTH adding a new task and editing an existing
// one, depending on whether `editingTask` is passed in from the parent.
function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
  const [title, setTitle] = useState("");

  // When the user clicks "Edit" on a task, pre-fill the form with
  // that task's current title.
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    } else {
      setTitle("");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (editingTask) {
      onUpdateTask(editingTask.id, trimmedTitle);
    } else {
      onAddTask(trimmedTitle);
    }

    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder={editingTask ? "Edit task..." : "Add a new task..."}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        {editingTask ? "Update Task" : "Add Task"}
      </button>
      {editingTask && (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancelEdit}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;
