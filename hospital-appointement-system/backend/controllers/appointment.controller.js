/*
 *   Copyright (c) 2026 
 *   All rights reserved.
 */
const Appointment = require("../models/Appointment");

exports.bookAppointment = async (req, res) => {
  const appointment = await Appointment.create(req.body);
  res.json(appointment);
};

exports.getAppointments = async (req, res) => {
  const appointments = await Appointment.find()
    .populate("patient")
    .populate("doctor");
  res.json(appointments);
};

exports.cancelAppointment = async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json("Appointment Cancelled");
};
