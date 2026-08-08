// routes/authRoutes.js
// Handles admin authentication endpoints under /api/auth

const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

router.post("/register", register); // used once to create the first admin
router.post("/login", login);

module.exports = router;
