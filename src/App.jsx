import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("new");

  const [editId, setEditId] = useState(null); 

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addOrUpdateTask = () => {
    if (!title.trim()) return;

    // edit the modes
    if (editId) {
      setTasks(tasks.map(t =>
        t.id === editId
          ? { ...t, title, desc, priority, dueDate }
          : t
      ));
      setEditId(null);
    }
    // Adding modes
    else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title,
          desc,
          priority,
          dueDate,
          status: "To-Do",
          createdAt: Date.now(),
        },
      ]);
    }

    setTitle("");
    setDesc("");
    setPriority("Low");
    setDueDate("");
    setFilter("All"); 
  };

  const editTask = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDesc(task.desc);
    setPriority(task.priority);
    setDueDate(task.dueDate || "");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const moveTask = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const getTasks = (status) => {
    let list = tasks.filter(t => t.status === status);

    if (filter !== "All") {
      list = list.filter(t => t.priority === filter);
    }

    list.sort((a, b) =>
      sort === "new" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt
    );

    return list;
  };

  return (
    <div className="app">
      {/* header*/}
      <header className="header">
        <h2>Task Manager</h2>
      </header>

      {/* filter work */}
      <div className="filters">
        <div>
          <label>Priority filter</label>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label>Sort by</label>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="new">Newest First</option>
            <option value="old">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Add or edit form */}
      <div className="add-task">
        <input
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
        <button onClick={addOrUpdateTask}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* board */}
      <div className="board">
        {["To-Do", "In-Progress", "Completed"].map(col => (
          <div key={col} className="column">
            <h3>{col}</h3>

            {getTasks(col).map(task => (
              <div key={task.id} className="task-card">
                <h4>{task.title}</h4>
                <p>{task.desc}</p>
                <span className={`badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
                {task.dueDate && <p className="due">Due: {task.dueDate}</p>}

                <div className="actions">
                  {col !== "Completed" && (
                    <button
                      onClick={() =>
                        moveTask(
                          task.id,
                          col === "To-Do" ? "In-Progress" : "Completed"
                        )
                      }
                    >
                      Move 
                    </button>
                  )}
                  <button className="edit" onClick={() => editTask(task)}>Edit</button>
                  <button className="delete" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}


