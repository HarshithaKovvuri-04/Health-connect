import { useState } from "react";
import axios from "axios";
import { User, Mail, Lock } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const registerHandler = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("Registration Successful");
      window.location.href = "/";
    } catch (err) {
      alert("Registration Failed (User may already exist)");
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md glass rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Create an Account</h1>

        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><User size={16} /></div>
            <input className="flex-1 bg-transparent outline-none text-white" placeholder="Full name" onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><Mail size={16} /></div>
            <input className="flex-1 bg-transparent outline-none text-white" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><Lock size={16} /></div>
            <input className="flex-1 bg-transparent outline-none text-white" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          </div>

          <select className="w-full p-2 rounded-md bg-white/5 text-white" onChange={(e) => setRole(e.target.value)}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          <div className="text-center">
            <button onClick={registerHandler} className="btn-glass w-full">Register</button>
          </div>

          <div className="text-center">
            <a href="/" className="text-white/90 underline">Back to Login</a>
          </div>
        </div>
      </div>
    </div>
  );
}
