// ToDoItem.jsx
// This component shows one single task.
// It also handles editing, deleting and marking complete.

import React, { useEffect, useState } from "react";

export default function ToDoItem({ todo, onToggleComplete, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  // Update text state if todo text changes
  useEffect(() => {
    setText(todo.text);
  }, [todo.text]);

  // Save edited text
  function saveEdit() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  }

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
        />

        {!isEditing ? (
          // Normal mode (not editing)
          <span className="todo-text" onDoubleClick={() => setIsEditing(true)}>
            {todo.text}
          </span>
        ) : (
          // Editing mode
          <input
            className="edit-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") {
                setIsEditing(false);
                setText(todo.text);
              }
            }}
            autoFocus
          />
        )}
      </div>

      <div className="actions">
        {!isEditing && (
          <button className="action-btn" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}

        {isEditing && (
          <>
            <button className="action-btn" onClick={saveEdit}>Save</button>
            <button
              className="action-btn"
              onClick={() => {
                setIsEditing(false);
                setText(todo.text);
              }}
            >
              Cancel
            </button>
          </>
        )}

        <button className="action-btn" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>

    </li>
  );
}
