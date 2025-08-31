import React, { useEffect, useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(true);

  const loadTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!task.trim()) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    const created = await res.json();
    setTodos((prev) => [...prev, created]);
    setTask("");
  };

  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div style={{ fontFamily: "ui-sans-serif, system-ui", padding: 24, maxWidth: 600, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 12 }}>DevOps To-Do App (Production)</h1>
      <p style={{ marginTop: 0, color: "#555" }}>React + Node + MongoDB (Docker Compose)</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          placeholder="New task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        />
        <button onClick={addTodo} style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer" }}>
          Add
        </button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : todos.length ? (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {todos.map((t) => (
            <li key={t._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", border: "1px solid #eee", borderRadius: 8, marginBottom: 8 }}>
              <span>{t.task}</span>
              <button onClick={() => deleteTodo(t._id)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer" }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div>No todos yet. Add one!</div>
      )}
    </div>
  );
}
