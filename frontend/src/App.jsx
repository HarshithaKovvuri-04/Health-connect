import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import DoctorDashboard from "./pages/DoctorDashboard";
import MyAppointments from "./pages/MyAppointments";
import Feedback from "./pages/Feedback";
import DoctorFeedback from "./pages/DoctorFeedback";
import DoctorProfile from "./pages/DoctorProfile";
import AddRemedy from "./pages/AddRemedy";
import PatientDashboard from "./pages/PatientDashboard";
import Remedies from "./pages/Remedies";
import MainLayout from "./components/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN (without MainLayout, or maybe with it?) Usually login doesn't need sidebar, but let's keep it wrapped for consistency or unwrap it? Let's just wrap it. */}
        <Route path="/" element={<Login />} />
        
        {/* COMMON */}
        <Route path="/register" element={<Login initialMode="signup" />} />

        {/* WRAPPED ROUTES */}
        <Route path="/*" element={
          <MainLayout>
            <Routes>
              {/* PATIENT */}
              <Route path="/patient/dashboard" element={<PatientDashboard />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/book" element={<BookAppointment />} />
              <Route path="/myappointments" element={<MyAppointments />} />
              <Route path="/remedies" element={<Remedies />} />
      
              {/* DOCTOR */}
              <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
              <Route path="/doctor/profile" element={<DoctorProfile />} />
              <Route path="/doctor/feedback" element={<DoctorFeedback />} />
              <Route path="/doctor/remedy" element={<AddRemedy />} />
      
              {/* COMMON */}
              <Route path="/feedback" element={<Feedback />} />
      
              {/* Additional quick routes used by Sidebar */}
              <Route path="/history" element={<MyAppointments />} />
              <Route path="/chatbox" element={<div>Chatbox (coming)</div>} />
              <Route path="/account" element={<div>Account Details (coming)</div>} />
            </Routes>
          </MainLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
