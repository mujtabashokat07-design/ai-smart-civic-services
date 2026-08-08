import { useState } from "react";
import api from "../api/api";

const priorityColor = {
  Low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200",
  High: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200",
  Critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200",
};

export default function ComplaintForm() {
  const [complaintText, setComplaintText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setError("");
      },
      () => setError("Could not fetch your location. Please allow location access.")
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!complaintText.trim()) {
      setError("Please describe your complaint before submitting.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("complaintText", complaintText);
      if (imageFile) formData.append("image", imageFile);
      if (location) {
        formData.append("lat", location.lat);
        formData.append("lng", location.lng);
      }

      const { data } = await api.post("/complaint", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(data.complaint);
      setComplaintText("");
      setImageFile(null);
      setImagePreview(null);
      setLocation(null);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-700/70 bg-slate-950/90 p-7 shadow-[0_25px_120px_-50px_rgba(15,23,42,0.9)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Citizen report</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Submit an issue in seconds.</h2>
          </div>
          <div className="rounded-full bg-slate-900/70 px-4 py-3 text-sm font-semibold text-slate-200 ring-1 ring-slate-700/80">
            Secure civic intake
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mt-8">
          <div className="space-y-3">
            <label htmlFor="complaintText" className="block text-sm font-semibold text-slate-200">
              Complaint description
            </label>
            <textarea
              id="complaintText"
              rows={6}
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              placeholder="Describe the civic issue with location, damage, or urgency..."
              className="w-full rounded-[28px] border border-slate-700 bg-slate-900/90 px-5 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-700 bg-slate-900/90 px-4 py-6 text-center transition hover:border-cyan-400 hover:bg-slate-950/95">
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-800 text-3xl text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                📷
              </span>
              <span className="mt-4 text-sm font-semibold text-slate-100">Upload image</span>
              <span className="mt-2 text-sm text-slate-400">Optional visual evidence for faster review.</span>
            </label>

            <button
              type="button"
              onClick={handleUseLocation}
              className="inline-flex h-full w-full flex-col justify-center rounded-[28px] border border-slate-700 bg-slate-900/90 px-4 py-6 text-left transition hover:border-cyan-400 hover:bg-slate-950/95"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-800 text-3xl text-cyan-300">📍</span>
              <span className="mt-4 text-sm font-semibold text-slate-100">Capture location</span>
              <span className="mt-2 text-sm text-slate-400">Attach GPS coordinates automatically.</span>
            </button>
          </div>

          {imagePreview && (
            <div className="rounded-[28px] border border-slate-700 bg-slate-950/95 p-4">
              <p className="text-sm font-semibold text-slate-200">Preview</p>
              <img src={imagePreview} alt="Complaint preview" className="mt-4 h-52 w-full rounded-[24px] object-cover" />
            </div>
          )}

          {location && (
            <div className="rounded-[28px] bg-slate-900/90 px-4 py-4 text-sm text-slate-200 ring-1 ring-slate-700/70">
              <p className="font-semibold text-slate-100">Location captured</p>
              <p className="mt-1 text-slate-400">Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}</p>
            </div>
          )}

          {error && (
            <div className="rounded-[28px] border border-rose-500/20 bg-rose-500/10 px-4 py-4 text-sm text-rose-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[3.5rem] w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-600 px-6 text-sm font-semibold text-slate-950 shadow-xl shadow-cyan-500/20 transition duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Submitting complaint..." : "Submit complaint"}
          </button>
        </form>
      </div>

      {result && (
        <div className="rounded-[32px] border border-slate-700/70 bg-slate-950/90 p-7 shadow-[0_20px_100px_-40px_rgba(15,23,42,0.95)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Success</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Complaint received</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Your request has been submitted and is being processed by the AI review pipeline.
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200">
              {result.status}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[28px] bg-slate-900/95 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Category</p>
              <p className="mt-3 text-lg font-semibold text-white">{result.category}</p>
            </div>
            <div className="rounded-[28px] bg-slate-900/95 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Priority</p>
              <span className={`mt-3 inline-flex rounded-full px-4 py-2 text-sm font-semibold ${priorityColor[result.priority]}`}>
                {result.priority}
              </span>
            </div>
            <div className="rounded-[28px] bg-slate-900/95 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">AI Summary</p>
              <p className="mt-3 text-base leading-6 text-slate-300">{result.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
