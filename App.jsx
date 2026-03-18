import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [user, setUser] = useState("");
  const [filterUser, setFilterUser] = useState("");

  const API_URL = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}?user=${filterUser}`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [filterUser]);

  const addTask = async () => {
    if (!title || !user) return alert("Enter task title and user");
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, user })
    });
    setTitle("");
    setUser("");
    fetchTasks();
  };

  const toggleStatus = async (id, completed) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed })
    });
    fetchTasks();
  };

  const deleteCompleted = async () => {
    await fetch(`${API_URL}/completed`, { method: "DELETE" });
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Task Manager</h2>
      <div>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="User"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div style={{ marginTop: "10px" }}>
        <input
          placeholder="Filter by user"
          onChange={(e) => setFilterUser(e.target.value)}
        />
        <button onClick={deleteCompleted}>Delete Completed Tasks</button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <li key={task._id} style={{ marginBottom: "10px" }}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: "10px"
              }}
            >
              {task.title} - {task.user}
            </span>
            <button onClick={() => toggleStatus(task._id, task.completed)}>
              {task.completed ? "Mark Pending" : "Mark Done"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;