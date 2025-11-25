// ToDoList.jsx
// This file shows all tasks using the map function.
// Each task is sent to the ToDoItem component.

import React from "react";
import ToDoItem from "./ToDoItem";

export default function ToDoList({ todos, onToggleComplete, onDelete, onEdit }) {

  // If there are no tasks
  if (todos.length === 0) {
    return <p className="small">No tasks added yet.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id}       // unique key as required
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
