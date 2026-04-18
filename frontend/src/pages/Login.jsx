import { useMemo, useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  Stethoscope,
  User,
} from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login({ initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode);
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [showPassword, setShowPassword] = useState(false);

  const emailState = useMemo(() => {
    if (!email) return "idle";
    return emailRegex.test(email) ? "valid" : "invalid";
  }, [email]);

  const fieldStateClass =
    emailState === "valid"
      ? "border-emerald-400 ring-emerald-300/70"
      : emailState === "invalid"
      ? "border-rose-400 ring-rose-300/70"
      : "border-white/35";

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

  const registerHandler = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("Registration Successful");
      setMode("login");
    } catch (err) {
      alert("Registration Failed (User may already exist)");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-medical-background">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full max-w-md rounded-2xl p-8 border border-white/40 bg-white/45 backdrop-blur-md shadow-2xl shadow-slate-300/30"
      >
        <h1 className="text-3xl font-bold text-center mb-2 text-slate-900">
          {isSignup ? "Create an Account" : "Sign in to HealthConnect"}
        </h1>
        <p className="text-center text-slate-600 text-sm mb-6">
          {isSignup ? "Join with your medical profile." : "Welcome back to your care dashboard."}
        </p>

        <div
          className="mb-6 relative flex rounded-xl border border-white/50 bg-white/30 p-1"
          role="tablist"
          aria-label="Authentication mode"
        >
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`w-1/2 rounded-lg py-2 text-sm font-medium z-10 ${
              !isSignup ? "text-slate-900" : "text-slate-600"
            }`}
            role="tab"
            aria-selected={!isSignup}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`w-1/2 rounded-lg py-2 text-sm font-medium z-10 ${
              isSignup ? "text-slate-900" : "text-slate-600"
            }`}
            role="tab"
            aria-selected={isSignup}
          >
            Sign-up
          </button>
          <motion.span
            className="absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-md"
            animate={{ x: isSignup ? "100%" : "0%" }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: isSignup ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isSignup ? -24 : 24 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="space-y-4"
          >
            {isSignup && (
              <div className="relative auth-field border border-white/35 rounded-xl px-3 pt-5 pb-2 focus-within:ring-2 focus-within:ring-medical-primary/35 focus-within:border-medical-primary/50">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                  <User size={16} strokeWidth={1.5} />
                </div>
                <input
                  id="full-name"
                  className="peer w-full bg-transparent text-slate-900 pl-8 pr-2 outline-none placeholder-transparent"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <label
                  htmlFor="full-name"
                  className="absolute left-11 top-1/2 -translate-y-1/2 text-slate-500 text-sm transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-medical-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Full name
                </label>
              </div>
            )}

            <div
              className={`relative auth-field border rounded-xl px-3 pt-5 pb-2 focus-within:ring-2 focus-within:border-medical-primary/50 ${fieldStateClass}`}
            >
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                <Mail size={16} strokeWidth={1.5} />
              </div>
              <input
                id="email"
                className="peer w-full bg-transparent text-slate-900 pl-8 pr-2 outline-none placeholder-transparent"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label
                htmlFor="email"
                className="absolute left-11 top-1/2 -translate-y-1/2 text-slate-500 text-sm transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-medical-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Email
              </label>
            </div>

            <div className="relative auth-field border border-white/35 rounded-xl px-3 pt-5 pb-2 focus-within:ring-2 focus-within:ring-medical-primary/35 focus-within:border-medical-primary/50">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                <Lock size={16} strokeWidth={1.5} />
              </div>
              <input
                id="password"
                className="peer w-full bg-transparent text-slate-900 pl-8 pr-10 outline-none placeholder-transparent"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label
                htmlFor="password"
                className="absolute left-11 top-1/2 -translate-y-1/2 text-slate-500 text-sm transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-medical-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Password
              </label>
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900"
              >
                {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>

            {isSignup && (
              <div className="relative">
                <label htmlFor="role" className="sr-only">
                  Select role
                </label>
                <select
                  id="role"
                  className="w-full p-3 rounded-xl border border-white/40 bg-white/35 text-slate-900 outline-none focus:ring-2 focus:ring-medical-primary/35 focus:border-medical-primary/50 appearance-none"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                </select>
                <div className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-medical-accent">
                  {role === "doctor" ? (
                    <Stethoscope size={16} strokeWidth={1.5} />
                  ) : (
                    <Heart size={16} strokeWidth={1.5} />
                  )}
                </div>
              </div>
            )}

            <div className="text-center pt-2">
              <button
                onClick={isSignup ? registerHandler : loginHandler}
                className="btn-glass btn-auth-glow w-full"
              >
                {isSignup ? "Create Account" : "Login"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 text-center text-sm">
          <button
            type="button"
            onClick={() => setMode(isSignup ? "login" : "signup")}
            className="text-medical-accent underline underline-offset-2"
          >
            {isSignup ? "Already have an account? Login" : "Need an account? Sign-up"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
