import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import DoctorDashboard from "./pages/DoctorDashboard";
import MyAppointments from "./pages/MyAppointments";
import Register from "./pages/Register";
import Feedback from "./pages/Feedback";
import DoctorFeedback from "./pages/DoctorFeedback";
import DoctorProfile from "./pages/DoctorProfile";
import Sidebar from "./components/Sidebar";
import AddRemedy from "./pages/AddRemedy";
import PatientDashboard from "./pages/PatientDashboard";
import Remedies from "./pages/Remedies";





function PageWrapper({ children }) {
  return (
    <div className="min-h-screen ml-64 p-10 bg-health">
      <div className="glass rounded-xl p-8 card-deep">
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Sidebar />

      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<PageWrapper><Login /></PageWrapper>} />

        {/* PATIENT */}
        <Route path="/patient/dashboard" element={<PageWrapper><PatientDashboard /></PageWrapper>} />
        <Route path="/doctors" element={<PageWrapper><Doctors /></PageWrapper>} />
        <Route path="/book" element={<PageWrapper><BookAppointment /></PageWrapper>} />
        <Route path="/myappointments" element={<PageWrapper><MyAppointments /></PageWrapper>} />
        <Route path="/remedies" element={<PageWrapper><Remedies /></PageWrapper>} />

        {/* DOCTOR */}
        <Route path="/doctor/dashboard" element={<PageWrapper><DoctorDashboard /></PageWrapper>} />
        <Route path="/doctor/profile" element={<PageWrapper><DoctorProfile /></PageWrapper>} />
        <Route path="/doctor/feedback" element={<PageWrapper><DoctorFeedback /></PageWrapper>} />
        <Route path="/doctor/remedy" element={<PageWrapper><AddRemedy /></PageWrapper>} />

        {/* COMMON */}
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        <Route path="/feedback" element={<PageWrapper><Feedback /></PageWrapper>} />

        {/* Additional quick routes used by Sidebar */}
        <Route path="/history" element={<PageWrapper><MyAppointments /></PageWrapper>} />
        <Route path="/chatbox" element={<PageWrapper><div>Chatbox (coming)</div></PageWrapper>} />
        <Route path="/account" element={<PageWrapper><div>Account Details (coming)</div></PageWrapper>} />
      </Routes>

    </BrowserRouter>
  );
}


export default App;
