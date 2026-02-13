/*
 *   Copyright (c) 2026 
 *   All rights reserved.
 */
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/appointments", require("./routes/appointment.routes"));

// Default Route
app.get("/", (req, res) => res.send("Hospital API Running 🚀"));

// 404 Handler
app.use((req, res) => res.status(404).json({ message: "Route Not Found" }));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
