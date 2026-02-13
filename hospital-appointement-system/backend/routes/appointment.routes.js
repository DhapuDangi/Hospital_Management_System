const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// GET all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json(appointments);
  } catch (error) {
    console.error("GET appointments error:", error.message);
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
});

// POST a new appointment
router.post("/", async (req, res) => {
  try {
    const { patientName, email, doctor, date, message } = req.body;

    if (!patientName || !email || !doctor || !date) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const appointment = await Appointment.create({ patientName, email, doctor, date, message });
    res.status(201).json(appointment);
  } catch (error) {
    console.error("POST appointment error:", error.message);
    res.status(500).json({ message: "Failed to book appointment" });
  }
});

module.exports = router;
