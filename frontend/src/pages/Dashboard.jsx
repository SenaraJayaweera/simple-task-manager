import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, addTask, updateTask, deleteTask } from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Pagination from "../components/Pagination";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await getTasks();
      setTasks(data);
      setError("");
    } catch {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdate = async (task) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, task);
        setEditingTask(null);
        setMessage("Task updated successfully");
      } else {
        await addTask(task);
        setMessage("Task added successfully");
      }
      fetchTasks();
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to save task");
    }
  };

  const handleDeleteClick = (id) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = async () => {
    try {
      await deleteTask(confirmDeleteId);
      setMessage("Task deleted successfully");
      setTimeout(() => setMessage(""), 3000);
      fetchTasks();
    } catch {
      setError("Failed to delete task");
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const handleToggle = async (task) => {
    try {
      await updateTask(task._id, {
        ...task,
        status: task.status === "Completed" ? "Pending" : "Completed",
      });
      setMessage("Task status updated");
      setTimeout(() => setMessage(""), 3000);
      fetchTasks();
    } catch {
      setError("Failed to update status");
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * tasksPerPage,
    currentPage * tasksPerPage,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white font-sans py-12 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Top Bar */}
        <div className="flex justify-end items-center mb-10">
          <button
            onClick={handleSignOut}
            className="px-6 py-2 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white text-sm font-bold shadow-[0_0_12px_rgba(239,68,68,0.7)] transition-all active:scale-95"
          >
            Sign Out
          </button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-white mb-2">
            Task <span className="text-green-400">Manager</span>
          </h1>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Stay organized. Stay productive.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative max-w-2xl mx-auto">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-400 pointer-events-none z-10"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-black border border-green-400 rounded-3xl pl-11 pr-20 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
          />
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-900 border border-red-500 text-red-300 px-5 py-4 rounded-2xl mb-6 shadow-lg max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {/* Success Banner */}
        {message && (
          <div className="bg-green-900 border border-green-500 text-green-300 px-5 py-4 rounded-2xl mb-6 shadow-lg max-w-2xl mx-auto">
            {message}
          </div>
        )}

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left — Form */}
          <div className="w-full lg:w-2/5 flex-shrink-0">
            <div className="bg-black rounded-3xl shadow-[0_0_15px_rgba(34,197,94,0.5)] border border-green-400 p-10 lg:sticky lg:top-10">
              <TaskForm
                onSubmit={handleAddOrUpdate}
                onCancel={() => setEditingTask(null)}
                initialData={editingTask}
              />
            </div>
          </div>

          {/* Right — Task List */}
          <div className="w-full lg:w-3/5">
            <div className="bg-black rounded-3xl shadow-[0_0_15px_rgba(34,197,94,0.5)] border border-green-400 p-10 min-h-96">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                  <svg
                    className="animate-spin h-8 w-8 mb-3 text-green-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  <span className="text-sm font-medium">Loading tasks...</span>
                </div>
              ) : (
                <TaskList
                  tasks={paginatedTasks}
                  onDelete={handleDeleteClick}
                  onToggle={handleToggle}
                  onEdit={setEditingTask}
                />
              )}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>

      {/* Confirm Delete Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
          <div className="bg-black rounded-3xl shadow-[0_0_20px_rgba(239,68,68,0.7)] border border-red-500 p-8 w-96 mx-4">
            <h2 className="text-lg font-bold text-white mb-2">Delete Task</h2>
            <p className="text-sm text-slate-400 mb-8">
              Are you sure you want to delete this task? This action cannot be
              undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-[0_0_10px_rgba(239,68,68,0.7)] transition-all active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
