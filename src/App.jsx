import "./App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import { Login } from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";

import Header from "./components/Header";
import Footer from "./components/Footer";

import SkillGraphPage from "./components/skill-graph/SkillGraphPage";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PersistLogin from "./components/PersistLogin";
import RequiredAuth from "./components/RequiredAuth";
import { RequireOtpVerification } from "./components/RequireOtpVerification";
import { Otp } from "./components/Otp";
import { UnAuthorized } from "./components/UnAuthorized";

import { Profile } from "./components/Profile";

import AchievementPopup from "./components/AchievementPopup";
import AchievementProvider from "./context/AchievementProvider";
import useAchievement from "./hooks/useAchievement";

import { AuthProvider } from "./context/AuthProvider";

import CoursesPage from "./components/CoursesPage";

// Student pages
import StudentDashboard from "./pages/StudentDashboard";
import StudentCourses from "./pages/StudentCourses";
import CourseDetails from "./pages/CourseDetails";
import LessonDetails from "./pages/LessonDetails";
import Achievements from "./pages/Achievements";

// Teacher pages
import TeacherDashboard from "./pages/TeacherDashboard";
import CreateLesson from "./pages/CreateLesson";
import CreateCourse from "./pages/CreateCourse";
import TeacherCourses from "./pages/TeacherCourses";
import TeacherCourseDetails from "./pages/TeacherCourseDetails";
import EditCourse from "./pages/EditCourse";
import TeacherLessonDetails from "./pages/TeacherLessonDetails";
import EditLesson from "./pages/EditLesson";

// Admin pages//
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCourseModerationPage from "./pages/admin/AdminCourseModerationPage";
import AdminSkills from "./pages/admin/AdminSkills";
import AdminActiveUsers from "./pages/admin/AdminActiveUsers";
import TeacherCourseManagement from "./pages/TeacherCourseManagementPage.jsx";

function AppContent() {
  const { achievement, showPopup, closePopup } = useAchievement();

  // Layouts
  const UserLayout = () => {
    return (
      <>
        <Header />
        <Outlet />
        <Footer />
      </>
    );
  };

  const AdminLayout = () => {
    return (
      <div className="admin-layout">
        <Header/>
        <Outlet />
      </div>
    );
  };
//
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" />
      <AchievementPopup
        achievement={achievement}
        show={showPopup}
        onClose={closePopup}
      />

      <Routes>
        {/* Public Routes */}
        <Route element={<PersistLogin />}>
          <Route element={<UserLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/unauthorized" element={<UnAuthorized />} />
          </Route>

          <Route element={<RequireOtpVerification />}>
            <Route element={<UserLayout />}>
              <Route path="/verify-otp" element={<Otp />} />
            </Route>
          </Route>

          {/* Authenticated Routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT", "ROLE_TEACHER", "ROLE_ADMIN"]} />}>
            <Route element={<UserLayout />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/courses/all" element={<CoursesPage />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/skills/graph" element={<SkillGraphPage/>}/>
              {/* Course viewing routes - accessible to all authenticated users */}
              <Route path="/student/courses/:courseId" element={<CourseDetails />} />
              <Route path="/student/courses/:courseId/lessons/:lessonId" element={<LessonDetails />} />
            </Route>
          </Route>

          {/* Student Routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
            <Route element={<UserLayout />}>
              <Route path="/dashboard/student" element={<StudentDashboard />} />
              <Route path="/student/courses" element={<StudentCourses mode="all" />} />
              <Route path="/student/my-courses" element={<StudentCourses mode="enrolled" />} />
            </Route>
          </Route>

          {/* Teacher Routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER", "ROLE_ADMIN"]} />}>
            <Route element={<UserLayout />}>
              <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
              <Route path="/teacher/lessons/new" element={<CreateLesson />} />
              <Route path="/teacher/course/new" element={<CreateCourse />} />
              <Route path="/teacher/my-courses" element={<TeacherCourses />} />
              <Route path="/teacher/courses/:courseId" element={<TeacherCourseDetails />} />
              <Route path="/teacher/courses/:courseId/lessons/:lessonId" element={<TeacherLessonDetails />} />
              <Route path="/teacher/courses/:courseId/lessons/:lessonId/edit" element={<EditLesson />} />
              <Route path="/teacher/courses/:courseId/edit" element={<EditCourse />} />
              <Route path="/teacher/courses/management" element={<TeacherCourseManagement />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<RequiredAuth allowedRoles={["ROLE_ADMIN"]} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/course-moderation" element={<AdminCourseModerationPage />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/active-users" element={<AdminActiveUsers />} />
              <Route path="/admin/skills" element={<AdminSkills />} />
            </Route>
          </Route>
        </Route>
      </Routes>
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
