import React from "react";
import { Link } from "react-router-dom";
import { Home, Calendar, Leaf } from "lucide-react";

export default function PatientDashboard() {
  const actions = [
    { title: "Dashboard", to: "/patient/dashboard", Icon: Home },
    { title: "My Appointments", to: "/myappointments", Icon: Calendar },
    { title: "Remedies", to: "/remedies", Icon: Leaf },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
      <p className="text-white/90 mb-6">Quick actions to manage your care.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {actions.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="glass rounded-xl p-8 flex flex-col items-center justify-center card-deep hover:scale-105 transition-all"
          >
            <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-white mb-4">
              <a.Icon size={28} />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-white">{a.title}</h3>
            <p className="text-white/80 text-center">Tap to open</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
