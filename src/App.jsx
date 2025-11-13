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

import StudentDashboard from "./pages/StudentDashboard.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <ToastContainer />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/unauthorized" element={<UnAuthorized />} />

        {/* Protected Routes (require login + correct role) */}
        <Route element={<PersistLogin />}>
          {/* Profile visible to both student and teacher */}
          <Route
            element={
              <RequiredAuth allowedRoles={["ROLE_STUDENT", "ROLE_TEACHER"]} />
            }
          >
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Student-only */}
          <Route
            element={<RequiredAuth allowedRoles={["ROLE_STUDENT"]} />}
          >
            <Route path="/dashboard/student" element={<StudentDashboard />} />
          </Route>

          {/* Teacher-only */}
          <Route
            element={<RequiredAuth allowedRoles={["ROLE_TEACHER"]} />}
          >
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

export default App;
