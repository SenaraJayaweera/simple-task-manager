import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, onCancel, initialData }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");

  useEffect(() => {
    setTitle(initialData?.title || "");
    setDescription(initialData?.description || "");
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return alert("Title is required");
    onSubmit({ title, description, status: initialData?.status || "Pending" });
    setTitle("");
    setDescription("");
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    if (onCancel) onCancel();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-extrabold text-green-400 tracking-tight mb-8">
        {initialData ? "Edit Task" : "New Task"}
      </h2>

      <div className="mb-6">
        <label className="block text-xs font-bold text-green-300 uppercase tracking-widest mb-2">
          Title
        </label>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-black border border-green-400 rounded-2xl px-5 py-4 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
        />
      </div>

      <div className="mb-8">
        <label className="block text-xs font-bold text-green-300 uppercase tracking-widest mb-2">
          Description
        </label>
        <textarea
          placeholder="Add some details (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-black border border-green-400 rounded-2xl px-5 py-4 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.5)] resize-none"
          rows="6"
        />
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 active:scale-95 text-black text-sm font-bold py-4 rounded-2xl shadow-[0_0_15px_rgba(34,197,94,0.7)] transition-all duration-150"
        >
          {initialData ? "Update Task" : "Add Task"}
        </button>

        {initialData && (
          <button
            type="button"
            onClick={handleCancel}
            className="w-full bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 text-sm font-semibold py-4 rounded-2xl transition-all duration-150"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
