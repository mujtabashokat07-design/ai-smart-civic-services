// routes/complaintRoutes.js
// Defines the complaint-related REST endpoints exactly as specified:
//   POST   /complaint
//   GET    /complaints
//   PATCH  /complaint/:id
// Plus a bonus GET /complaints/stats endpoint used by the dashboard charts.

const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints,
  updateComplaint,
  getStats,
} = require("../controllers/complaintController");

const upload = require("../middleware/upload");
const { protect } = require("../middleware/auth");

// Public: citizen submits a complaint (with optional image file field "image")
router.post("/complaint", upload.single("image"), createComplaint);

// Public: anyone can view the complaint list (could be made protect-only if desired)
router.get("/complaints", getComplaints);

// Bonus: aggregated stats for charts
router.get("/complaints/stats", getStats);

// Protected: only logged-in admins can update complaint status
router.patch("/complaint/:id", protect, updateComplaint);

module.exports = router;
