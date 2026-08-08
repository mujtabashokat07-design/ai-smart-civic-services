// scripts/seedAdmin.js
// Run with: npm run seed:admin
// Creates the initial admin account using values from .env
// (ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD) so you can log into the dashboard.

require("dotenv").config();
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const mongoose = require("mongoose");

async function seed({ connect = true, disconnect = true } = {}) {
  if (connect) {
    await connectDB();
  }

  const name = process.env.ADMIN_NAME || "Admin";
  const email = process.env.ADMIN_EMAIL || "admin@civic.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`ℹ️  Admin already exists: ${email}`);
  } else {
    await Admin.create({ name, email, password });
    console.log(`✅ Admin created — email: ${email}, password: ${password}`);
  }

  if (disconnect && connect) {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  seed().then(() => process.exit(0)).catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
}

module.exports = seed;
