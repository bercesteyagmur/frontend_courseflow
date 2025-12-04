import "./App.css";
import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UnAuthorized } from "./components/UnAuthorized";
import RequiredAuth from "./components/RequiredAuth";
import { Profile } from "./components/Profile";
import PersistLogin from "./components/PersistLogin";
import { Otp } from "./components/Otp";
import { RequireOtpVerification } from "./components/RequireOtpVerification";
import { AchievementPopup } from "./components/AchievementPopup";
import { AchievementProvider } from "./context/AchievementProvider.jsx";
import { useAchievement } from "./hooks/useAchievement.js";

import StudentDashboard from "./pages/StudentDashboard.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";

function AppContent() {
  const { achievement, showPopup, closePopup } = useAchievement();

  return (
    <BrowserRouter>
      <Header />
      <ToastContainer position="top-right" />

      <AchievementPopup
        achievement={achievement}
        show={showPopup}
        onClose={closePopup}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/unauthorized" element={<UnAuthorized />} />

        {/* Protected area: needs valid token */}
        <Route element={<PersistLogin />}>
          {/* OTP verification route for logged-in but not-yet-verified users */}
          <Route element={<RequireOtpVerification />}>
            <Route path="/verify-otp" element={<Otp />} />
          </Route>

          {/* Profile visible to both student and teacher */}
          <Route
            element={
              <RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_STUDENT"]} />
            }
          >
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Student-only dashboard */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
            <Route path="/dashboard/student" element={<StudentDashboard />} />
          </Route>

          {/* Teacher-only dashboard */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
            <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          </Route>
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Landing />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

function App() {
  return (
    <AchievementProvider>
      <AppContent />
    </AchievementProvider>
  );
}

export default App;
