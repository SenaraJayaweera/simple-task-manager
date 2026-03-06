import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  const completed = tasks.filter((t) => t.status === "Completed").length;

  return (
    <div>
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500">
          <p className="text-sm font-semibold">No tasks yet. Add one!</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-green-400">
              All Tasks
            </h2>
            <span className="text-xs font-bold bg-black border border-green-400 text-green-400 px-3 py-1 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]">
              {completed}/{tasks.length} completed
            </span>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onDelete={onDelete}
                onToggle={onToggle}
                onEdit={onEdit}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
