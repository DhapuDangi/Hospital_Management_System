import { useEffect, useState } from "react";
import api from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    api.get("/auth/users").then((res) => {
      setDoctors(res.data.filter((u) => u.role === "doctor"));
    });
  }, []);

  return (
    <div className="page-container">
      <h2>Our Doctors</h2>
      {doctors.map((d) => (
        <div className="card" key={d._id}>
          <h3>{d.name}</h3>
          <p>{d.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Doctors;
