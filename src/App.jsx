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

function App() {
  return (
    <BrowserRouter>
      <Header />
      <ToastContainer />
      <ToastContainer />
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

        {/* /Student Routes */}
        <Route element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}>
            {/* ALL courses (Explore) */}
            <Route
                path="/student/courses"
                element={<StudentCourses mode="all" />}
            />

            {/* My courses */}
            <Route
                path="/student/my-courses"
                element={<StudentCourses mode="enrolled" />}
            />

            <Route path="/student/courses/:courseId" element={<CourseDetails />} />
            <Route
                path="/student/courses/:courseId/lessons/:lessonId"
                element={<LessonDetails />}
            />
        </Route>

            <Route element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}>
                <Route path="/teacher/lessons/new" element={<CreateLesson />} />
                <Route path="/teacher/course/new" element={<CreateCourse />} />
            </Route>
                  </Route>
              </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

/*
When the application first runs, React always starts from App.jsx.
To learn more about routing, visit:
https://www.w3schools.com/react/react_router.asp
*/
