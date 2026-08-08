import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ComplaintList from "../components/ComplaintList";
import StatsCharts from "../components/StatsCharts";
import api from "../api/api";

const CATEGORIES = ["Water", "Garbage", "Road", "Electricity", "Drainage", "Other"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const STAT_CARD = [
  { label: "Total Complaints", key: "total", accent: "text-sky-500" },
  { label: "Pending", key: "Pending", accent: "text-amber-500" },
  { label: "In Progress", key: "In Progress", accent: "text-sky-500" },
  { label: "Resolved", key: "Resolved", accent: "text-emerald-500" },
];

export default function AdminDashboard() {
  const isLoggedIn = Boolean(localStorage.getItem("adminToken"));
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ byCategory: [], byPriority: [], byStatus: [] });
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = {};
      if (categoryFilter) params.category = categoryFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (statusFilter) params.status = statusFilter;

      const [complaintsRes, statsRes] = await Promise.all([
        api.get("/complaints", { params }),
        api.get("/complaints/stats"),
      ]);

      setComplaints(complaintsRes.data.complaints);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load complaints. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, priorityFilter, statusFilter]);

  useEffect(() => {
    if (isLoggedIn) fetchComplaints();
  }, [isLoggedIn, fetchComplaints]);

  const filteredComplaints = useMemo(() => {
    if (!searchQuery.trim()) return complaints;
    return complaints.filter((complaint) => {
      const value = `${complaint.summary} ${complaint.complaintText}`.toLowerCase();
      return value.includes(searchQuery.toLowerCase());
    });
  }, [complaints, searchQuery]);

  const statusCounts = useMemo(() => {
    const totals = { total: complaints.length, Pending: 0, "In Progress": 0, Resolved: 0 };
    stats.byStatus?.forEach((item) => {
      totals[item._id] = item.count;
    });
    return totals;
  }, [complaints.length, stats.byStatus]);

  const handleStatusChange = async (id, status) => {
    setComplaints((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
    try {
      await api.patch(`/complaint/${id}`, { status });
    } catch (err) {
      setError("Failed to update status. Reverting.");
      fetchComplaints();
    }
  };

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="rounded-[40px] border border-slate-800/80 bg-slate-950/95 p-8 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.9)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Admin control center</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Civic complaint operations</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
                Keep city response workflows efficient, transparent, and data-driven.
              </p>
            </div>
            <button
              type="button"
              onClick={fetchComplaints}
              className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-600 px-6 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:brightness-110"
            >
              Refresh data
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STAT_CARD.map((stat) => (
              <div key={stat.key} className="rounded-[32px] border border-slate-800/70 bg-slate-900/95 p-6 shadow-[0_20px_50px_-25px_rgba(15,23,42,0.7)]">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-400">{stat.label}</p>
                <p className={`mt-4 text-4xl font-semibold ${stat.accent}`}>{statusCounts[stat.key] ?? 0}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <section className="space-y-6">
            <div className="rounded-[32px] border border-slate-800/70 bg-slate-950/95 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Complaint feed</h2>
                  <p className="mt-2 text-sm text-slate-400">Search, filter, and manage complaints in real time.</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
                  Showing {filteredComplaints.length} of {complaints.length} complaints
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <label className="space-y-2 text-sm text-slate-300">
                  Search
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search complaints"
                    className="w-full rounded-[28px] border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  Category
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full rounded-[28px] border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">All categories</option>
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  Priority
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="w-full rounded-[28px] border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">All priorities</option>
                    {PRIORITIES.map((priority) => (
                      <option key={priority} value={priority}>{priority}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  Status
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full rounded-[28px] border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">All statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-800/70 bg-slate-950/95 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]">
              <StatsCharts byCategory={stats.byCategory} byPriority={stats.byPriority} />
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-slate-800/70 bg-slate-950/95 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]">
              {error && <p className="rounded-[28px] bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
              {loading ? (
                <div className="space-y-4">
                  <div className="h-4 w-2/5 rounded-full bg-slate-800" />
                  <div className="h-4 w-full rounded-full bg-slate-800" />
                  <div className="h-4 w-4/5 rounded-full bg-slate-800" />
                  <div className="h-4 w-3/5 rounded-full bg-slate-800" />
                </div>
              ) : (
                <ComplaintList complaints={filteredComplaints} onStatusChange={handleStatusChange} />
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
