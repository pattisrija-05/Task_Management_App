const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="rounded-lg bg-white p-4 text-center text-slate-500 shadow dark:bg-slate-800 dark:text-slate-300">
        No tasks found.
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="rounded-lg bg-white p-4 shadow dark:bg-slate-800"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold dark:text-white">{task.title}</h3>
            <span className="rounded bg-slate-200 px-2 py-1 text-sm dark:bg-slate-700 dark:text-white">
              {task.status}
            </span>
          </div>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{task.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span>Priority: {task.priority}</span>
            <span>
              Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "N/A"}
            </span>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="rounded bg-amber-500 px-3 py-1 text-white hover:bg-amber-600"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
