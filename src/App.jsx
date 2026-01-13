import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";

import Header from "./components/Header";
import Footer from "./components/Footer";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PersistLogin from "./components/PersistLogin";
import RequiredAuth from "./components/RequiredAuth";
import { RequireOtpVerification } from "./components/RequireOtpVerification";
import { Otp } from "./components/Otp";
import { UnAuthorized } from "./components/UnAuthorized";

import { Profile } from "./components/Profile";

import AchievementPopup from "./components/AchievementPopup";
import AchievementProvider from "./context/AchievementProvider.jsx";
import useAchievement from "./hooks/useAchievement.js";

import { AuthProvider } from "./context/AuthProvider.jsx";

import CoursesPage from "./components/CoursesPage.jsx";

// Student pages
import StudentDashboard from "./pages/StudentDashboard.jsx";
import StudentCourses from "./pages/StudentCourses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import LessonDetails from "./pages/LessonDetails.jsx";

// Teacher pages
import TeacherDashboard from "./pages/TeacherDashboard.jsx";
import CreateLesson from "./pages/CreateLesson.jsx";
import CreateCourse from "./pages/CreateCourse.jsx";
import TeacherCourses from "./pages/TeacherCourses.jsx";
import TeacherCourseDetails from "./pages/TeacherCourseDetails.jsx";
import EditCourse from "./pages/EditCourse.jsx";
import TeacherLessonDetails from "./pages/TeacherLessonDetails.jsx";
import EditLesson from "./pages/EditLesson.jsx";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminCourseModerationPage from "./pages/admin/AdminCourseModerationPage.jsx";
import AdminSkills from "./pages/admin/AdminSkills";
import AdminActiveUsers from "./pages/admin/AdminActiveUsers";

function AppContent() {
  const { achievement, showPopup, closePopup } = useAchievement();

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />
        <main className="app-content">
        <ToastContainer position="top-right" />

          <AchievementPopup
              achievement={achievement}
              show={showPopup}
              onClose={closePopup}
          />

          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/unauthorized" element={<UnAuthorized />} />

            <Route element={<PersistLogin />}>
              <Route element={<RequireOtpVerification />}>
                <Route path="/verify-otp" element={<Otp />} />
              </Route>

              <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_STUDENT"]} />}>
                <Route path="/profile" element={<Profile />} />
                <Route path="/courses/all" element={<CoursesPage />} />
              </Route>

              <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
                <Route path="/dashboard/student" element={<StudentDashboard />} />
                <Route path="/student/courses" element={<StudentCourses mode="all" />} />
                <Route path="/student/my-courses" element={<StudentCourses mode="enrolled" />} />
                <Route path="/student/courses/:courseId" element={<CourseDetails />} />
                <Route
                    path="/student/courses/:courseId/lessons/:lessonId"
                    element={<LessonDetails />}
                />
              </Route>

              <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
                <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
                <Route path="/teacher/lessons/new" element={<CreateLesson />} />
                <Route path="/teacher/course/new" element={<CreateCourse />} />
                <Route path="/teacher/my-courses" element={<TeacherCourses />} />
                <Route path="/teacher/courses/:courseId" element={<TeacherCourseDetails />} />
                <Route
                  path="/teacher/courses/:courseId/lessons/:lessonId"
                  element={<TeacherLessonDetails />}
                />
                <Route
                  path="/teacher/courses/:courseId/lessons/:lessonId/edit"
                  element={<EditLesson />}
                />
                <Route path="/teacher/courses/:courseId/edit" element={<EditCourse />} />
              </Route>

              <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route
                  path="/admin/course-moderation"
                  element={<AdminCourseModerationPage />}
                />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route
                  path="/admin/active-users"
                  element={<AdminActiveUsers />}
                />
                <Route path="/admin/skills" element={<AdminSkills />} />
              </Route>
              <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
                <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
              </Route>
            </Route>

          </Routes>
        </main>
      <Footer />
    </div>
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
