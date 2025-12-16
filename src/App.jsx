import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";

import Header from "./components/Header";
import Footer from "./components/Footer";
<<<<<<< HEAD
=======
import CreateLesson from "./pages/CreateLesson.jsx";
import CreateCourse from "./pages/CreateCourse.jsx";
import CreateQuestion from "./pages/CreateQuestion.jsx";
import CreateTest from "./pages/CreateTest.jsx";
import StudentCourses from "./pages/StudentCourses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import LessonDetails from "./pages/LessonDetails.jsx";
>>>>>>> main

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
<<<<<<< HEAD
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import { ReportsManagement } from "./pages/ReportsManagement.jsx";

=======

import { AuthProvider } from "./context/AuthProvider.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminCourseModerationPage from "./pages/admin/AdminCourseModerationPage.jsx";

>>>>>>> main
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
<<<<<<< HEAD
        {/* Public routes */}
=======
        {/* Public Routes */}
>>>>>>> main
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/unauthorized" element={<UnAuthorized />} />

<<<<<<< HEAD
        {/* Protected routes */}
        <Route element={<PersistLogin />}>
          {/* OTP verification */}
=======
        {/* Protected Routes */}
        <Route element={<PersistLogin />}>
          {/* OTP Verification */}
>>>>>>> main
          <Route element={<RequireOtpVerification />}>
            <Route path="/verify-otp" element={<Otp />} />
          </Route>

          {/* Profile (student or teacher) */}
<<<<<<< HEAD
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_STUDENT"]} />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Student routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
            <Route path="/dashboard/student" element={<StudentDashboard />} />

            <Route path="/student/courses" element={<StudentCourses mode="all" />} />
            <Route path="/student/my-courses" element={<StudentCourses mode="enrolled" />} />

            <Route path="/student/courses/:courseId" element={<CourseDetails />} />
            <Route
              path="/student/courses/:courseId/lessons/:lessonId"
              element={<LessonDetails />}
=======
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
>>>>>>> main
            />
          </Route>

<<<<<<< HEAD
          {/* Teacher routes */}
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
=======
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
            <Route path="/teacher/questions/new" element={<CreateQuestion />} />
            <Route path="/teacher/tests/new" element={<CreateTest />} />
>>>>>>> main
          </Route>

          {/* Admin routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route
              path="/admin/course-moderation"
              element={<AdminCourseModerationPage />}
            />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
<<<<<<< HEAD
=======

          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
            <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          </Route>
>>>>>>> main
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
