import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import toast from "react-hot-toast";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  status: "todo"
};

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const { user, logout } = useAuth();

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (_error) {
      toast.error("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    darkMode ? root.classList.add("dark") : root.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
      auth: { token }
    });

    socket.on("taskCreated", (task) => setTasks((prev) => [task, ...prev]));
    socket.on("taskUpdated", (updated) =>
      setTasks((prev) => prev.map((task) => (task._id === updated._id ? updated : task)))
    );
    socket.on("taskDeleted", ({ id }) =>
      setTasks((prev) => prev.filter((task) => task._id !== id))
    );

    return () => socket.disconnect();
  }, []);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTaskId) {
        await api.put(`/tasks/${editingTaskId}`, formData);
        toast.success("Task updated");
      } else {
        await api.post("/tasks", formData);
        toast.success("Task created");
      }
      setFormData(initialForm);
      setEditingTaskId(null);
    } catch (_error) {
      toast.error("Task save failed");
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setFormData({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : ""
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted");
    } catch (_error) {
      toast.error("Delete failed");
    }
  };

  const clearEditing = () => {
    setEditingTaskId(null);
    setFormData(initialForm);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;
      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  return (
    <div className="min-h-screen bg-slate-100 p-4 dark:bg-slate-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold dark:text-white">Welcome, {user?.name}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="rounded bg-slate-700 px-3 py-2 text-white"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button
              onClick={logout}
              className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>

        <TaskForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          isEditing={Boolean(editingTaskId)}
          clearEditing={clearEditing}
        />

        <div className="my-4 grid gap-2 rounded-lg bg-white p-4 shadow dark:bg-slate-800 sm:grid-cols-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <TaskList tasks={filteredTasks} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
};

export default Dashboard;
