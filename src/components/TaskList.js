import React from "react";
import TaskItem from "./TaskItem";

// Component-based structure: TaskList only handles rendering the
// collection; each individual task's display/behavior lives in TaskItem.
function TaskList({ tasks, onDelete, onEdit, onToggleComplete }) {
  if (tasks.length === 0) {
    return <p className="empty-text">No tasks yet. Add one above to get started.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
