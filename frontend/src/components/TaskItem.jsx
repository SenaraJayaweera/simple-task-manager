export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const isCompleted = task.status === "Completed";

  return (
    <div
      className={`flex justify-between items-start rounded-2xl p-4 mb-3 border transition-all duration-200 ${
        isCompleted
          ? "bg-black border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"
          : "bg-black border-slate-700 shadow-[0_0_10px_rgba(255,255,255,0.15)] hover:border-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]"
      }`}
    >
      {/* Task details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h3
            className={`text-sm font-bold leading-snug truncate ${
              isCompleted
                ? "line-through text-slate-500"
                : "text-white"
            }`}
          >
            {task.title}
          </h3>
          {isCompleted && (
            <span className="flex-shrink-0 text-xs font-bold text-green-400 bg-black border border-green-500 px-2 py-0.5 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]">
              Completed
            </span>
          )}
        </div>
        {task.description && (
          <p
            className={`text-xs mt-0.5 leading-relaxed ${
              isCompleted ? "text-slate-500" : "text-slate-400"
            }`}
          >
            {task.description}
          </p>
        )}
        <small className="text-xs text-slate-500 mt-1 block">
          {new Date(task.createdAt).toLocaleString()}
        </small>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 ml-4 flex-shrink-0">
        <button
          onClick={() => onToggle(task)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
            isCompleted
              ? "bg-amber-600 text-black hover:bg-amber-500 shadow-[0_0_10px_rgba(251,191,36,0.7)]"
              : "bg-green-500 text-black hover:bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.7)]"
          }`}
        >
          {isCompleted ? "Mark Pending" : "Mark Completed"}
        </button>
        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-500 text-black hover:bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.7)] transition-all active:scale-95"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)] transition-all active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
