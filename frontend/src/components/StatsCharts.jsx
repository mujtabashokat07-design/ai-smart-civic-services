import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend, Title);

const CATEGORY_COLORS = ["#2563eb", "#f59e0b", "#10b981", "#8b5cf6", "#06b6d4", "#64748b"];
const PRIORITY_COLORS = { Low: "#10b981", Medium: "#f59e0b", High: "#f97316", Critical: "#ef4444" };

export default function StatsCharts({ byCategory, byPriority }) {
  const categoryData = {
    labels: byCategory.map((item) => item._id || "Unknown"),
    datasets: [
      {
        label: "Complaints",
        data: byCategory.map((item) => item.count),
        backgroundColor: CATEGORY_COLORS,
        borderRadius: 12,
      },
    ],
  };

  const priorityData = {
    labels: byPriority.map((item) => item._id || "Unknown"),
    datasets: [
      {
        data: byPriority.map((item) => item.count),
        backgroundColor: byPriority.map((item) => PRIORITY_COLORS[item._id] || "#94a3b8"),
      },
    ],
  };

  return (
    <div className="grid gap-6 xl:grid-cols-1">
      <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950/95">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Category breakdown</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Complaints per category</h3>
          </div>
        </div>
        <div className="h-[320px] w-full rounded-[28px] bg-white p-4 dark:bg-slate-900">
          <Bar
            data={categoryData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true, ticks: { precision: 0 } },
              },
            }}
          />
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-950/95">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Priority mix</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Complaints by priority</h3>
          </div>
        </div>
        <div className="h-[320px] w-full rounded-[28px] bg-white p-4 dark:bg-slate-900">
          <Pie
            data={priorityData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { position: "bottom", labels: { boxWidth: 12, padding: 16 } },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
