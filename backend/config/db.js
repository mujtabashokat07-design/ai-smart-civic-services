// config/db.js
// Handles the connection to MongoDB using Mongoose.

const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

const connectDB = async () => {
  const localUri = process.env.MONGO_URI || "mongodb://localhost:27017/civic_services";

  try {
    await mongoose.connect(localUri);
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
    return;
  } catch (error) {
    console.warn("⚠️  Local MongoDB connection failed:", error.message);
    console.warn("⚠️  Falling back to in-memory MongoDB for development/demo.");
  }

  try {
    if (!mongoServer) {
      mongoServer = await MongoMemoryServer.create();
    }
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log(`✅ In-memory MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error("❌ In-memory MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
