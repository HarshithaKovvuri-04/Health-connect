import { useEffect, useState } from "react";
import axios from "axios";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/doctors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setDoctors(res.data))
      .catch(() => {
        alert("Unauthorized — login again");
        window.location.href = "/";
      });
  }, []);

  const bookNow = (doctorId) => {
    window.location.href = `/book?doctor=${doctorId}`;
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Doctors List</h1>

      {doctors.map((doc) => (
        <div key={doc.id}>
          <h3>{doc.name}</h3>
          <p>{doc.specialization}</p>
          <p>{doc.experience} Years</p>

          <button onClick={() => bookNow(doc.id)}>Book Appointment</button>

          <hr />
        </div>
      ))}
    </div>
  );
}
