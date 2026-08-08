// models/Complaint.js
// Defines the shape of a "complaint" document stored in MongoDB.

const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    // The raw text the citizen typed describing the issue
    complaintText: {
      type: String,
      required: [true, "Complaint text is required"],
      trim: true,
    },

    // Optional URL to an uploaded image (served from /uploads)
    image: {
      type: String,
      default: null,
    },

    // Optional GPS coordinates of where the issue is located
    location: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },

    // These 3 fields are filled in automatically by the AI service
    category: {
      type: String,
      enum: ["Water", "Garbage", "Road", "Electricity", "Drainage", "Other"],
      default: "Other",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    summary: {
      type: String,
      default: "",
    },

    // Workflow status, updated by admins from the dashboard
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("Complaint", complaintSchema);
