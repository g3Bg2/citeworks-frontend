import { useState, useEffect } from "react";
import { fetchWeather } from "../services/api";

const emptyForm = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  due_date: "",
  city: "",
  weather: "",
  temperature: "",
};

function TaskForm({ task, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const isEditing = !!task;

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "pending",
        priority: task.priority || "medium",
        due_date: task.dueDate ? task.dueDate.split("T")[0] : "",
        city: "",
        weather: task.weather || "",
        temperature: task.temperature ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [task]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Fetch weather from third-party API when user provides a city
  const handleFetchWeather = async () => {
    if (!form.city.trim()) return;
    setWeatherLoading(true);
    setWeatherError("");
    try {
      const res = await fetchWeather(form.city);
      setForm({
        ...form,
        weather: res.data.weather,
        temperature: res.data.temperature,
      });
    } catch (err) {
      setWeatherError(
        err.response?.data?.error || "Failed to fetch weather"
      );
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
      due_date: form.due_date || null,
      weather: form.weather || null,
      temperature: form.temperature !== "" ? parseFloat(form.temperature) : null,
    };
    onSubmit(payload);
    if (!isEditing) setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {isEditing ? "Edit Task" : "Create New Task"}
      </h2>

      <div className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter task title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter task description"
          />
        </div>

        {/* Status & Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* Weather Integration — Third-party API */}
        <div className="border-t border-gray-200 pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City (for weather)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g. London"
            />
            <button
              type="button"
              onClick={handleFetchWeather}
              disabled={weatherLoading || !form.city.trim()}
              className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 disabled:opacity-50 text-sm font-medium"
            >
              {weatherLoading ? "Loading..." : "Get Weather"}
            </button>
          </div>
          {weatherError && (
            <p className="text-red-600 text-sm mt-1">{weatherError}</p>
          )}
          {form.weather && (
            <p className="text-sm text-gray-600 mt-2">
              Weather: <span className="capitalize">{form.weather}</span>
              {form.temperature !== "" && ` | ${form.temperature}°C`}
            </p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium text-sm"
        >
          {isEditing ? "Update Task" : "Create Task"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 font-medium text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
