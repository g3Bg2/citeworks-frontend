import { useState, useEffect } from "react";
import { getTasks } from "../services/api";
import DashboardCharts from "../components/DashboardCharts";

function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dashboard auto-updates by re-fetching tasks on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await getTasks();
        setTasks(res.data);
        setError("");
      } catch (err) {
        setError("Failed to load dashboard data. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();

    // Auto-refresh every 10 seconds so the dashboard updates when tasks change
    const interval = setInterval(loadTasks, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <DashboardCharts tasks={tasks} />
    </div>
  );
}

export default DashboardPage;
