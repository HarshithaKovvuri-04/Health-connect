import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorFeedback() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/feedback/doctor", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setList(res.data));
  }, []);

  return (
    <div style={{ textAlign:"center" }}>
      <h1>Patient Feedback</h1>

      {list.map(f => (
        <div key={f.id}>
          <h3>Patient: {f.patient_name}</h3>
          <p>Rating: ⭐ {f.rating}</p>
          <p>Comment: {f.comment}</p>
          <hr/>
        </div>
      ))}
    </div>
  );
}
