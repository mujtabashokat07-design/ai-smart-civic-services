const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

const priorityStyles = {
  Low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200",
  High: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-200",
  Critical: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200",
};

const statusStyles = {
  Pending: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-900/20 dark:text-amber-200",
  "In Progress": "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-500/40 dark:bg-sky-900/20 dark:text-sky-200",
  Resolved: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-900/20 dark:text-emerald-200",
};

export default function ComplaintList({ complaints, onStatusChange }) {
  if (complaints.length === 0) {
    return (
      <div className="rounded-[32px] border border-dashed border-slate-700/60 bg-slate-950/80 px-6 py-16 text-center text-slate-400 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.8)]">
        <p className="text-lg font-semibold text-white">No complaints found</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">Adjust your filters or wait for new citizen reports.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {complaints.map((complaint) => (
        <article key={complaint._id} className="overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-950/95 shadow-[0_25px_90px_-50px_rgba(15,23,42,0.9)] transition duration-300 hover:-translate-y-1 hover:border-cyan-500/20 hover:bg-slate-900/95">
          <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr] xl:items-start">
            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-400">
                <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-200">{complaint.category}</span>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${priorityStyles[complaint.priority]}`}>{complaint.priority}</span>
                <span className="rounded-full border border-slate-800 px-3 py-1 text-slate-400">{new Date(complaint.createdAt).toLocaleDateString()}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white">{complaint.summary}</h3>
              <p className="text-sm leading-7 text-slate-300">{complaint.complaintText}</p>
              {complaint.location?.lat && (
                <p className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
                  📍 {complaint.location.lat.toFixed(3)}, {complaint.location.lng.toFixed(3)}
                </p>
              )}
            </div>

            <div className="space-y-5 border-l border-slate-800/70 p-6 sm:p-8">
              {complaint.image ? (
                <img
                  src={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${complaint.image}`}
                  alt="Complaint attachment"
                  className="h-64 w-full rounded-[28px] object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center rounded-[28px] bg-slate-900 text-sm text-slate-400">
                  No image attached
                </div>
              )}
              <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/95 p-4">
                <label className="block text-xs uppercase tracking-[0.32em] text-slate-500">Status</label>
                <select
                  value={complaint.status}
                  onChange={(e) => onStatusChange(complaint._id, e.target.value)}
                  className="mt-3 w-full rounded-full border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="inline-flex min-h-[3rem] items-center justify-center rounded-full bg-cyan-500/15 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                  onClick={() => onStatusChange(complaint._id, complaint.status)}
                >
                  Update
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-[3rem] cursor-not-allowed items-center justify-center rounded-full border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-200 opacity-80"
                  title="Delete is not implemented in this version"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
