import React, { useEffect, useState } from "react";
import axios from "axios";
import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export default function Remedies() {
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/remedies")
      .then((res) => setList(res.data))
      .catch(() => setList([]));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Natural Remedies</h1>
      <p className="text-lg text-white/90 mb-6">Browse safe, natural remedies — curated for you.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((r) => (
          <div key={r.id} className="glass rounded-xl p-6 card-deep flex flex-col">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white">
                <Leaf size={24} />
              </div>
            </div>

            <h3 className="text-xl font-semibold text-center mb-2 text-white">{r.title}</h3>

            <p className="text-center text-white/80 mb-6 flex-1">{r.description?.slice(0, 120)}{r.description && r.description.length > 120 ? "..." : ""}</p>

            <div className="flex justify-center">
              <Link to={`/remedy/${r.id}`} className="btn-glass">Read More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
