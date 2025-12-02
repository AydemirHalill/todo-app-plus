function TaskItem({ task, onToggle, onDelete }) {
  return (
    <>
      <span
        className={`flex-1 transition-all duration-300 ease-in-out ${
          task.completed
            ? "line-through text-gray-500 italic"
            : "text-gray-900 "
        }`}
      >
        {task.title} ({task.category})
      </span>

      <div className="flex items-center gap-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 cursor-pointer accent-blue-500 transition-transform duration-200"
        />

        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </>
  );
}

export default TaskItem;
