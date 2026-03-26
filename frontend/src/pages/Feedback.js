import { useEffect, useState } from "react";
import axios from "axios";

export default function Feedback() {
  const params = new URLSearchParams(window.location.search);
  const appointmentId = params.get("appointment");

  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [isEdit, setEdit] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/feedback/patient/${appointmentId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      if (res.data) {
        setRating(res.data.rating);
        setComment(res.data.comment);
        setEdit(true);
      }
    });

  }, [appointmentId]);


  const submit = async () => {
    const token = localStorage.getItem("token");

    if (isEdit) {
      await axios.put("http://localhost:5000/api/feedback",
        { appointment_id: appointmentId, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Feedback Updated");
    } 
    else {
      await axios.post("http://localhost:5000/api/feedback",
        { appointment_id: appointmentId, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Feedback Submitted");
    }

    window.location.href="/myappointments";
  };

  return (
    <div style={{ textAlign:"center" }}>
      <h2>{isEdit ? "Edit Feedback" : "Give Feedback"}</h2>

      <input 
        type="number"
        value={rating}
        placeholder="Rating (1–5)"
        onChange={(e)=>setRating(e.target.value)}
      /><br/><br/>

      <textarea 
        value={comment}
        onChange={(e)=>setComment(e.target.value)}
      /><br/><br/>

      <button onClick={submit}>
        {isEdit ? "Update Feedback" : "Submit"}
      </button>
    </div>
  );
}
