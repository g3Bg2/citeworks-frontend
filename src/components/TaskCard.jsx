const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const priorityColors = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-orange-100 text-orange-700",
  high: "bg-red-100 text-red-700",
};

function TaskCard({ task, onEdit, onDelete }) {
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1 mr-2">
          {task.title}
        </h3>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-3">{task.description}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-3">
        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[task.status] || "bg-gray-100 text-gray-700"}`}
        >
          {task.status}
        </span>
        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[task.priority] || "bg-gray-100 text-gray-700"}`}
        >
          {task.priority} priority
        </span>
      </div>

      {dueDate && (
        <p className="text-xs text-gray-500 mb-2">Due: {dueDate}</p>
      )}

      {/* Weather info from third-party API */}
      {task.weather && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-600">
          <span>🌤</span>
          <span className="capitalize">{task.weather}</span>
          {task.temperature != null && (
            <span className="font-medium">{task.temperature}°C</span>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskCard;
