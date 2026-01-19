import { NavLink, useNavigate } from 'react-router-dom';
import './Header.css';
import useLogout from '../hooks/useLogout';
import useAuth from '../hooks/useAuth';
import BrandLogo from './BrandLogo';
import { AuthContextType } from '../types/authTypes';

export default function Header() {
    const { auth } = useAuth() as AuthContextType;
    const navigate = useNavigate();
    const logout = useLogout();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const getDashboardPath = () => {
        if (auth?.role === "Admin" || auth?.roles?.includes("ROLE_ADMIN")) {
            return "/admin/dashboard";
        }
        if (auth?.roles?.includes("ROLE_TEACHER")) {
            return "/dashboard/teacher";
        }
        if (auth?.roles?.includes("ROLE_STUDENT")) {
            return "/dashboard/student";
        }
        return "/";
    };

    return (
        <header className="app-header">
            <div className="header-container">
                <BrandLogo variant="header" />

                <nav className="header-nav">
                    {auth?.accessToken ? (
                        <>
                            {auth?.role === "ROLE_ADMIN" ? (
                                <div className="nav-links">
                                    <NavLink to="/admin/dashboard" className="nav-link">Dashboard</NavLink>
                                    <NavLink to="/admin/users" className="nav-link">Manage Users</NavLink>
                                    <NavLink to="/admin/courses" className="nav-link">Manage Courses</NavLink>
                                    <button className="btn btn-signout" onClick={handleLogout}>
                                        Sign out
                                    </button>
                                </div>
                            ) : (
                                <div className="nav-links">
                                    <NavLink to={getDashboardPath()} className="nav-link">Dashboard</NavLink>
                                    <NavLink to="/courses/all" className="nav-link">Courses</NavLink>
                                    <NavLink to="/achievements" className="nav-link">Achievements</NavLink>
                                    <NavLink to="/profile" className="nav-link">Profile</NavLink>
                                    <button className="btn btn-signout" onClick={handleLogout}>
                                        Sign out
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="nav-links">
                            <NavLink to="/signup" className="btn btn-signup">
                                Sign up
                            </NavLink>
                            <NavLink to="/login" className="btn btn-login">
                                Log in
                            </NavLink>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}
