// controllers/complaintController.js
// Contains the business logic for creating, listing, and updating complaints.

const Complaint = require("../models/Complaint");
const { analyzeComplaint } = require("../services/aiService");

// POST /complaint
// Citizen submits a new complaint. We run it through the AI service,
// then save the enriched result to MongoDB.
async function createComplaint(req, res) {
  try {
    const { complaintText, lat, lng } = req.body;

    if (!complaintText || complaintText.trim().length === 0) {
      return res.status(400).json({ message: "complaintText is required" });
    }

    // 1. Ask the AI to classify the complaint
    const aiResult = await analyzeComplaint(complaintText);

    // 2. Build the image URL if a file was uploaded (multer puts it on req.file)
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    // 3. Save everything to the database
    const complaint = await Complaint.create({
      complaintText,
      image: imageUrl,
      location: {
        lat: lat ? parseFloat(lat) : null,
        lng: lng ? parseFloat(lng) : null,
      },
      category: aiResult.category,
      priority: aiResult.priority,
      summary: aiResult.summary,
      status: "Pending",
    });

    // 4. Return the full processed complaint to the frontend
    return res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });
  } catch (error) {
    console.error("createComplaint error:", error);
    return res.status(500).json({ message: "Server error while creating complaint" });
  }
}

// GET /complaints
// Admin dashboard fetches all complaints, optionally filtered by
// ?category=Water&priority=High&status=Pending
async function getComplaints(req, res) {
  try {
    const { category, priority, status } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (priority) filter.priority = priority;
    if (status) filter.status = status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({ count: complaints.length, complaints });
  } catch (error) {
    console.error("getComplaints error:", error);
    return res.status(500).json({ message: "Server error while fetching complaints" });
  }
}

// PATCH /complaint/:id
// Admin updates the status of a complaint (Pending -> In Progress -> Resolved)
async function updateComplaint(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["Pending", "In Progress", "Resolved"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `status must be one of: ${validStatuses.join(", ")}` });
    }

    const updated = await Complaint.findByIdAndUpdate(id, { status }, { new: true });

    if (!updated) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.status(200).json({ message: "Complaint updated", complaint: updated });
  } catch (error) {
    console.error("updateComplaint error:", error);
    return res.status(500).json({ message: "Server error while updating complaint" });
  }
}

// GET /complaints/stats
// Returns aggregated counts for the dashboard charts
async function getStats(req, res) {
  try {
    const byCategory = await Complaint.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);
    const byPriority = await Complaint.aggregate([
      { $group: { _id: "$priority", count: { $sum: 1 } } },
    ]);
    const byStatus = await Complaint.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    return res.status(200).json({ byCategory, byPriority, byStatus });
  } catch (error) {
    console.error("getStats error:", error);
    return res.status(500).json({ message: "Server error while fetching stats" });
  }
}

module.exports = { createComplaint, getComplaints, updateComplaint, getStats };
