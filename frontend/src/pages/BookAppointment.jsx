import { useState } from "react";
import axios from "axios";

export default function BookAppointment() {
  const params = new URLSearchParams(window.location.search);
  const doctorId = params.get("doctor");

  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [reason, setReason] = useState("");




 const submit = async () => {
  const token = localStorage.getItem("token");

  try {
    await axios.post(
      "http://localhost:5000/api/appointments",
      {
  doctor_id: doctorId,
  appointment_date: date,
  appointment_start: start,
  appointment_end: end,
  reason
},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Appointment Requested");
  } 
  catch (err) {
    alert(err.response?.data?.error || "Booking failed");
  }
};

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Book Appointment</h1>

      <h3>Doctor ID: {doctorId}</h3>

      <input
        type="date"
        onChange={(e)=> setDate(e.target.value)}
      /><br /><br />

<input type="time" onChange={(e)=> setStart(e.target.value)} />
<br/><br/>
<input type="time" onChange={(e)=> setEnd(e.target.value)} />
<br/><br/>
<textarea
  placeholder="Reason for Appointment"
  onChange={(e) => setReason(e.target.value)}
  required
/>
<br/><br/>



      <button onClick={submit}>Confirm Booking</button>
    </div>
  );
}
