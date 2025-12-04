import "./App.css";
import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CreateLesson from "./pages/CreateLesson.jsx";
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
import AdminDashboard from "./pages/admin/AdminDashboard";

import { ReportsManagement } from "./pages/ReportsManagement.jsx";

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

      <div style={{ minHeight: "calc(100vh - 140px)" }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/unauthorized" element={<UnAuthorized />} />

          {/* Protected Routes */}
          <Route element={<PersistLogin />}>
            {/* OTP Verification Route, only for logged in users and not verified */}
            <Route element={<RequireOtpVerification />}>
              <Route path="/verify-otp" element={<Otp />} />
            </Route>
            <Route
              element={
                <RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_STUDENT"]} />
              }
            >
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route
              element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}
            ></Route>
          </Route>

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />


        </Routes>
      </div>
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
            <Route path="/teacher/lessons/new" element={<CreateLesson />} />
          </Route>

          <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
            <Route
              path="/admin/reportdashboard"
              element={<ReportsManagement />}
            />
          </Route>
        </Route>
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
