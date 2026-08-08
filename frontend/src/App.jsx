import { Routes, Route } from "react-router-dom";
import ComplaintPage from "./pages/ComplaintPage";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

// Top-level router: maps URLs to pages.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ComplaintPage />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
