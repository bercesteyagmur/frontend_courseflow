import "./App.css";
import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CreateLesson from "./pages/CreateLesson.jsx";
import CreateCourse from "./pages/CreateCourse.jsx";
import StudentCourses from "./pages/StudentCourses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import LessonDetails from "./pages/LessonDetails.jsx";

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
import { ReportsManagement } from "./pages/ReportsManagement.jsx";

import { AuthProvider } from "./context/AuthProvider.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";


function AppContent() {
    const { achievement, showPopup, closePopup } = useAchievement();

    return (
        <BrowserRouter>
            <Header />

            <ToastContainer position="top-right" />

            {/* Global Achievement Popups */}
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

<<<<<<< HEAD
                {/* Protected Routes */}
                <Route element={<PersistLogin />}>
                    {/* OTP Verification */}
                    <Route element={<RequireOtpVerification />}>
                        <Route path="/verify-otp" element={<Otp />} />
                    </Route>
=======
          <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/reports" element={<ReportsManagement />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
          
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
            <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          </Route>
        </Route>
      </Routes>
>>>>>>> main

                    {/* Profile (student or teacher) */}
                    <Route
                        element={
                            <RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_STUDENT"]} />
                        }
                    >
                        <Route path="/profile" element={<Profile />} />
                    </Route>

                    {/* Student Dashboard */}
                    <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
                        <Route path="/dashboard/student" element={<StudentDashboard />} />

                        {/* Student Course Pages */}
                        <Route
                            path="/student/courses"
                            element={<StudentCourses mode="all" />}
                        />
                        <Route
                            path="/student/my-courses"
                            element={<StudentCourses mode="enrolled" />}
                        />

                        <Route
                            path="/student/courses/:courseId"
                            element={<CourseDetails />}
                        />
                        <Route
                            path="/student/courses/:courseId/lessons/:lessonId"
                            element={<LessonDetails />}
                        />
                    </Route>

                    {/* Teacher Dashboard */}
                    <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
                        <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
                        <Route path="/teacher/lessons/new" element={<CreateLesson />} />
                        <Route path="/teacher/course/new" element={<CreateCourse />} />
                    </Route>

                    {/* Admin */}
                    <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/reports" element={<ReportsManagement />} />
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
