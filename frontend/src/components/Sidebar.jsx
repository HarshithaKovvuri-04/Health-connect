import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const loc = useLocation();

  const items = [
    { to: "/patient/dashboard", label: "Dashboard" },
    { to: "/history", label: "History" },
    { to: "/chatbox", label: "Chatbox" },
    { to: "/remedies", label: "Remedies" },
    { to: "/account", label: "Account Details" },
  ];

  return (
    <aside className="fixed top-0 left-0 h-full w-64 flex flex-col items-start py-8" style={{ backgroundColor: "#0d5d6e" }}>
      <div className="w-full px-6 mb-8">
        <h2 className="text-white text-2xl font-bold">Healthcare App</h2>
      </div>

      <nav className="w-full px-2 space-y-1">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className={`sidebar-link ${loc.pathname.startsWith(it.to) ? "bg-white/10" : ""}`}
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white">
              {it.label.charAt(0)}
            </span>
            <span className="text-lg">{it.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto w-full px-6">
        <button
          onClick={() => { localStorage.clear(); window.location.href = "/login"; }}
          className="w-full btn-glass"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
