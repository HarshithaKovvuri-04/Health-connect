import { useEffect, useState } from "react";
import axios from "axios";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/patient/appointments", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setAppointments(res.data))
  }, []);

  function FeedbackButton({ appointmentId }) {
    const [feedbackExists, setExists] = useState(false);

    useEffect(() => {
      const token = localStorage.getItem("token");

      axios.get(`http://localhost:5000/api/feedback/patient/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        if (res.data) setExists(true);
      });
    }, [appointmentId]);

    if (!feedbackExists)
      return (
        <button className="btn-glass" onClick={() => window.location.href=`/feedback?appointment=${appointmentId}`}>
          Give Feedback
        </button>
      );

    return (
      <button className="btn-glass" onClick={() => window.location.href=`/feedback?appointment=${appointmentId}&edit=true`}>
        Edit Feedback
      </button>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">My Appointments</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {appointments.map(a => (
          <div key={a.id} className="glass rounded-xl p-6 card-deep">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold">Dr. {a.doctor_name}</h3>
                <p className="text-white/90">{a.appointment_date} • {a.appointment_start} — {a.appointment_end}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">Status</p>
                <p className="text-white/90">{a.status}</p>
              </div>
            </div>

            <div className="mb-3">
              <p><strong>Reason:</strong> {a.reason}</p>
            </div>

            {a.prescription && (
              <div className="mb-3">
                <p className="font-medium">Prescription</p>
                <p className="text-white/90">{a.prescription}</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              {a.status === "approved" && <FeedbackButton appointmentId={a.id} />}
              <a className="ml-auto text-white/80 underline" href={`/appointment/${a.id}`}>View Details</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
