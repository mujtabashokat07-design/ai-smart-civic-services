// server.js
// Entry point for the AI Smart Civic Services backend.

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const seedAdmin = require("./scripts/seedAdmin");
const complaintRoutes = require("./routes/complaintRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// --- Middleware ---
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json()); // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// Serve uploaded complaint images statically at /uploads/<filename>
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- Routes ---
// Complaint routes are mounted at root so paths match exactly:
// POST /complaint, GET /complaints, PATCH /complaint/:id
app.use("/", complaintRoutes);

// Auth routes for the admin dashboard login
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AI Smart Civic Services API is running" });
});

// --- 404 handler ---
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// --- Global error handler (catches multer errors, etc.) ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || "Something went wrong" });
});

// --- Start server ---
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => seedAdmin({ connect: false, disconnect: false }))
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Server startup failed:", error);
    process.exit(1);
  });
