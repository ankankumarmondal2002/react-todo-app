// App.jsx
// This is the main file of the To-Do app.
// It handles all the tasks, input box, and buttons.
// Also saves the tasks in localStorage so the data stays after refresh.

import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";

export default function App() {

  // Load saved tasks from localStorage
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos.v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState("");

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem("todos.v1", JSON.stringify(todos));
  }, [todos]);

  // Add a new task
  function addTodo() {
    const text = input.trim();
    if (!text) return;

    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
  }

  // Mark task as completed or not
  function toggleComplete(id) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  // Delete task
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  // Edit task text
  function editTodo(id, newText) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  }

  // Clear completed tasks only
  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  // Clear all tasks
  function clearAll() {
    setTodos([]);
  }

  return (
    <div className="app-wrap">
      <div className="container">

        <Header />

        {/* Input section */}
        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <button className="btn btn-primary" onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Task list */}
        <ToDoList
          todos={todos}
          onToggleComplete={toggleComplete}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {/* Footer buttons */}
        <div className="footer">
          <div className="small">{todos.length} tasks</div>
          <div>
            <button className="action-btn" onClick={clearCompleted}>
              Clear Completed
            </button>
            <button
              className="action-btn"
              style={{ marginLeft: 8 }}
              onClick={clearAll}
            >
              Clear All
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
