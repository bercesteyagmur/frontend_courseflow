// src/components/Header.jsx
import { NavLink, Link } from 'react-router-dom';
import './Header.css';
import { useNavigate } from 'react-router-dom';
import useLogout from '../hooks/useLogout';
import useAuth from '../hooks/useAuth';

export default function Header() {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const logout = useLogout();

  const handleLogout = async () => {
    await logout();
    navigate('/');
    };

    const handleHomeClick = () => {
        if (!auth?.accessToken) {
            navigate("/");
            return;
        }

        // ADMIN
        if (auth?.role === "Admin" || auth?.roles?.includes("ROLE_ADMIN")) {
            navigate("/admin/dashboard");
            return;
        }

        // TEACHER
        if (auth?.roles?.includes("ROLE_TEACHER")) {
            navigate("/dashboard/teacher");
            return;
        }

        // STUDENT
        if (auth?.roles?.includes("ROLE_STUDENT")) {
            navigate("/dashboard/student");
            return;
        }

        // fallback
        navigate("/");
    };

  return (
    <header className="header">
      <nav
        className="navbar navbar-expand-lg navbar-light custom-navbar border-bottom"
        style={{ padding: '1.2rem' }}
      >
        <div className="container-fluid">
        <button
            type="button"
            onClick={handleHomeClick}
            className="navbar-brand brand d-flex align-items-center"
            style={{
                gap: "0.5rem",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
            }}
        >
            <img
                src="/img/heroicons-outline_book-open.png"
                alt="CourseFlow logo"
                className="brand-logo"
                style={{ width: 45 }}
            />
            <span
                className="brand-text"
                style={{ fontWeight: 500, color: "#4b0a65" }}
            >
                CourseFlow
            </span>
        </button>

          {/* Hamburger menu */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Right side */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 nav-links">
              <li className="nav-item auth-buttons" style={{ display: 'flex', gap: '2rem' }}>

                {/* USER NAVBAR - ADMIN can see*/}
                {auth?.accessToken && auth?.role == ("ROLE_ADMIN") && (
                  <div className="d-flex align-items-center" style={{ gap: '1.5rem' }}>
                    <NavLink to="/admin/dashboard" className="nav-link">Dashboard</NavLink>
                    <NavLink to="/admin/users" className="nav-link">Manage Users</NavLink>
                    <NavLink to="/admin/courses" className="nav-link">Manage Courses</NavLink>
                  </div>
                )}

                {/* USER NAVBAR - ADMIN cant see*/}
                {auth?.accessToken && !auth?.roles?.includes("ROLE_ADMIN") && (
                  <div className="d-flex align-items-center" style={{ gap: '1.5rem' }}>
                    <NavLink to="/courses/all" className="nav-link">Courses</NavLink>
                    <NavLink to="/achievements" className="nav-link">Achievements</NavLink>
                    <NavLink to="/profile" className="nav-link">Profile</NavLink>
                  </div>
                )}


                {/* COMMON -> logout + greeting */}
                {auth?.accessToken ? (
                  <>
                    <Link
                      to="/profile"
                      className="navbar-text"
                      style={{ fontWeight: 500, textDecoration: 'none', color: 'inherit' }}
                    >
                      Hello, {auth?.email}
                    </Link>
                    <button
                      className="btn btn-dark"
                      style={{ fontWeight: 500, border: '1px solid #000' }}
                      onClick={handleLogout}
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/signup"
                      className="btn"
                      style={{
                        background: '#fff',
                        color: '#000',
                        border: '1px solid #000',
                        fontWeight: 500,
                      }}
                    >
                      Sign up
                    </NavLink>

                    <NavLink
                      to="/login"
                      className="btn"
                      style={{
                        background: '#000',
                        color: '#fff',
                        border: '1px solid #000',
                        fontWeight: 500,
                      }}
                    >
                      Log in
                    </NavLink>
                  </>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
