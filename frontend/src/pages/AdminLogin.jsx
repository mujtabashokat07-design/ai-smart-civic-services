import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("adminToken", data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full rounded-[40px] border border-slate-800/70 bg-slate-950/95 p-10 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.9)] backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">
                <ShieldCheck className="h-4 w-4" />
                Secure admin portal
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Admin access</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Enterprise-grade government login</h1>
                <p className="max-w-xl text-base leading-8 text-slate-400">
                  Sign in to review citizen reports, manage case status, and view actionable municipal analytics.
                </p>
              </div>
              <div className="rounded-[32px] border border-slate-800/70 bg-slate-900/90 p-5 text-sm text-slate-400">
                <p className="font-semibold text-slate-100">Seeded admin credentials</p>
                <p className="mt-2 text-slate-500">Use the values from your backend <code className="rounded bg-slate-800/70 px-1 py-0.5 text-sm text-cyan-200">.env</code> file.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-[32px] border border-slate-800/70 bg-slate-900/95 p-8 shadow-[0_30px_90px_-50px_rgba(15,23,42,0.9)]">
              <div className="space-y-3">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-200">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-3 w-full rounded-[28px] border border-slate-700 bg-slate-950 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-200">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-3 w-full rounded-[28px] border border-slate-700 bg-slate-950 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>
              {error && (
                <p className="rounded-[28px] border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-600 px-6 py-4 text-sm font-semibold text-slate-950 transition duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
