import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

// Using JSONPlaceholder as a mock REST API so Axios calls are real and live.
// Note: JSONPlaceholder doesn't actually persist changes on its server,
// so we sync the response into local React state (useState) to reflect
// CRUD operations in the UI -- this is a common/accepted pattern when
// a real backend isn't available for a class project.
const API_URL = "https://jsonplaceholder.typicode.com/todos";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ - fetch initial tasks with Axios
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await axios.get(API_URL, {
          params: { _limit: 7 }, // keep the list small/demo-friendly
        });
        const formatted = response.data.map((item) => ({
          id: item.id,
          title: item.title,
          completed: item.completed,
        }));
        setTasks(formatted);
        setError("");
      } catch (err) {
        setError("Failed to load tasks. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // CREATE - add a new task
  const addTask = async (title) => {
    try {
      const response = await axios.post(API_URL, {
        title,
        completed: false,
        userId: 1,
      });

      // JSONPlaceholder returns a fake id (always 201); generate a
      // unique local id so multiple new tasks don't collide.
      const newTask = {
        id: Date.now(),
        title: response.data.title || title,
        completed: false,
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
    } catch (err) {
      setError("Failed to add task. Please try again.");
    }
  };

  // UPDATE - edit an existing task's title
  const updateTask = async (id, newTitle) => {
    try {
      await axios.put(`${API_URL}/${id}`, {
        id,
        title: newTitle,
        completed: false,
        userId: 1,
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, title: newTitle } : task
        )
      );
      setEditingTask(null);
    } catch (err) {
      setError("Failed to update task. Please try again.");
    }
  };

  // UPDATE - toggle completed status
  const toggleComplete = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      await axios.put(`${API_URL}/${id}`, {
        ...task,
        completed: !task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch (err) {
      setError("Failed to update task status.");
    }
  };

  // DELETE - remove a task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err) {
      setError("Failed to delete task. Please try again.");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Management App</h1>
        <p className="subtitle">Built with React, useState, and Axios</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main className="app-main">
        <TaskForm
          onAddTask={addTask}
          editingTask={editingTask}
          onUpdateTask={updateTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        {loading ? (
          <p className="loading-text">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onDelete={deleteTask}
            onEdit={setEditingTask}
            onToggleComplete={toggleComplete}
          />
        )}
      </main>
    </div>
  );
}

export default App;
