import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sparkles, ShieldCheck, LogOut } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState("dark");
  const isLoggedIn = Boolean(localStorage.getItem("adminToken"));

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved || "dark";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  };

  const activeLink = useMemo(
    () => (path) =>
      location.pathname === path
        ? "text-white font-semibold"
        : "text-slate-400 hover:text-white",
    [location.pathname]
  );

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-sky-600 text-slate-950 shadow-lg shadow-cyan-500/20">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold">AI Smart Civic</span>
            <span className="text-xs text-slate-400">Government platform</span>
          </div>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5">
          <nav className="hidden items-center gap-5 md:flex">
            <Link to="/" className={activeLink("/")}>Submit</Link>
            <Link to="/admin" className={activeLink("/admin")}>Dashboard</Link>
            <Link to="/admin/login" className={activeLink("/admin/login")}>Login</Link>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 px-4 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white"
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
