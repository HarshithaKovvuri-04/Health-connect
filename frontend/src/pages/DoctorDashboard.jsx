import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [credits, setCredits] = useState(0);

  // ---- Get Credits ----
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/doctor/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCredits(res.data.credits))
      .catch(() => console.log("Unable to load credits"));
  }, []);

  // ---- Get Appointments ----
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/doctor/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAppointments(res.data))
      .catch(() => alert("Doctor login required"));
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/doctor/appointments/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Updated");
    window.location.reload();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-bold">Doctor Dashboard</h1>
        <div className="glass rounded-full px-4 py-2">Credits: {credits}</div>
      </div>

      <div className="space-y-4 mb-6">
        <a className="btn-glass" href="/doctor/feedback">View Feedback</a>
        <a className="btn-glass" href="/doctor/profile">Edit Profile</a>
        <a className="btn-glass" href="/doctor/remedy">Add Remedy</a>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {appointments.map((appt) => (
          <div key={appt.id} className="glass rounded-xl p-6 card-deep">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-white/90">Appointment ID: {appt.id}</p>
                <h3 className="text-xl font-semibold">Patient ID: {appt.patient_id}</h3>
                <p className="text-white/90">{appt.appointment_date} • {appt.appointment_start} — {appt.appointment_end}</p>
              </div>

              <div className="text-right">
                <p className="font-medium">Status</p>
                <p className="text-white/90">{appt.status}</p>
              </div>
            </div>

            <p className="mb-3"><strong>Reason:</strong> {appt.reason}</p>

            <div className="flex items-center gap-3">
              {appt.status === "pending" ? (
                <>
                  <button className="btn-glass" onClick={() => updateStatus(appt.id, "approved")}>
                    Approve
                  </button>

                  <button className="btn-glass" onClick={() => updateStatus(appt.id, "rejected")}>
                    Reject
                  </button>
                </>
              ) : (
                <h3 className="text-white/90">Status: {appt.status}</h3>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
