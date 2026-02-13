import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Appointments.css";

const Appointments = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    doctor: "",
    date: "",
    message: "",
  });

  const [appointments, setAppointments] = useState([]);

  // ✅ Add your functions here
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/appointments");
      setAppointments(res.data);
    } catch (error) {
      console.error("Fetch appointments error:", error.response?.data || error.message);
      alert("Failed to load appointments. Check server logs.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/appointments", formData);
      alert("Appointment Booked Successfully ✅");
      setFormData({ patientName: "", email: "", doctor: "", date: "", message: "" });
      fetchAppointments(); // refresh list
    } catch (error) {
      console.error("Booking error:", error.response?.data || error.message);
      alert("Failed to book appointment. Check server logs.");
    }
  };

  // fetch appointments when component mounts
  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="appointment-page">
      <div className="appointment-card">
        <h2>Book Appointment</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="patientName"
            placeholder="Full Name"
            value={formData.patientName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="doctor"
            placeholder="Doctor Name"
            value={formData.doctor}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Health Issue (optional)"
            value={formData.message}
            onChange={handleChange}
          />
          <button type="submit">Book Appointment</button>
        </form>
      </div>

      <div className="appointment-list">
        <h3>Your Appointments</h3>
        {appointments.length === 0 && <p>No appointments booked yet.</p>}
        {appointments.map((app) => (
          <div className="appointment-item" key={app._id}>
            <p><b>Name:</b> {app.patientName}</p>
            <p><b>Email:</b> {app.email}</p>
            <p><b>Doctor:</b> {app.doctor}</p>
            <p><b>Date:</b> {app.date}</p>
            {app.message && <p><b>Message:</b> {app.message}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;
