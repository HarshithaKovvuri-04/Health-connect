import { useState } from "react";
import axios from "axios";
import { Mail, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginHandler = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "doctor") window.location.href = "/doctor/dashboard";
      else window.location.href = "/patient/dashboard";
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Login Failed");
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md glass rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Sign in to HealthConnect</h1>

        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><Mail size={16} /></div>
            <input
              className="flex-1 bg-transparent outline-none text-white"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><Lock size={16} /></div>
            <input
              className="flex-1 bg-transparent outline-none text-white"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="text-center">
            <button onClick={loginHandler} className="btn-glass w-full">Login</button>
            <div className="mt-3"><a href="/register" className="text-white/90 underline">Don't have an account? Register</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}
