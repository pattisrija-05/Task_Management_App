const TaskForm = ({
  formData,
  onChange,
  onSubmit,
  isEditing,
  clearEditing
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-lg bg-white p-4 shadow dark:bg-slate-800"
    >
      <h2 className="text-lg font-semibold dark:text-white">
        {isEditing ? "Edit Task" : "Create Task"}
      </h2>
      <input
        name="title"
        value={formData.title}
        onChange={onChange}
        placeholder="Task title"
        className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        required
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={onChange}
        placeholder="Description"
        className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      />
      <div className="grid gap-2 sm:grid-cols-3">
        <select
          name="priority"
          value={formData.priority}
          onChange={onChange}
          className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={onChange}
          className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <select
          name="status"
          value={formData.status}
          onChange={onChange}
          className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {isEditing ? "Update Task" : "Add Task"}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={clearEditing}
            className="rounded bg-slate-500 px-4 py-2 text-white hover:bg-slate-600"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
