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
import AchievementPopup from "./components/AchievementPopup";
import AchievementProvider from "./context/AchievementProvider.jsx";
import useAchievement from "./hooks/useAchievement.js";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { AuthProvider } from "./context/AuthProvider.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";

import AdminCourseModerationPage from "./pages/admin/AdminCourseModerationPage.jsx";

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

          <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
            <Route path="/dashboard/student" element={<StudentDashboard />} />
          </Route>

          <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/course-moderation" element={<AdminCourseModerationPage/>}/>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
            <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          </Route>
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AchievementProvider>
        <AppContent />
      </AchievementProvider>
    </AuthProvider>
  );
}

export default App;
