import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../api/userAuthService.js";
import { useAuth } from "../hooks/useAuth.js";
<<<<<<< HEAD
import { getRolesFromToken } from "../api/Jwt";
=======
import { getRolesFromToken } from "../api/Jwt.js";
>>>>>>> yagmur-admin-dashboard

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const {auth} = useAuth();

  const navigate = useNavigate();
  const { setAuth, persist, setPersist } = useAuth();

  const togglePersist = () => setPersist((prev) => !prev);

  useEffect(() => {
    localStorage.setItem("persist", JSON.stringify(persist));
  }, [persist]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
<<<<<<< HEAD
      // pass persist so backend can set cookie lifetime
      const res = await loginUser(email, password, setAuth, persist);
      const roles = getRolesFromToken(res?.data) || [];

      let target = null;
      if (roles.includes("ROLE_TEACHER")) target = "/dashboard/teacher";
      else if (roles.includes("ROLE_STUDENT")) target = "/dashboard/student";
      else if (roles.includes("ROLE_ADMIN")) target = "/"; // TODO: add admin page later

      if (res?.status === 200 && target) {
        toast.success("Logged in successfully");
        navigate(target, { replace: true });
      } else if (res?.status === 200 && !target) {
        toast.error("Invalid role assigned");
=======
      const response = await loginUser(email, password, setAuth, persist);
      if (response.status === 200) {


         
        toast.success("Logged in successfully");
        const roles = getRolesFromToken(response.data);
        if(roles.includes("ROLE_ADMIN")){
          navigate("/admin/dashboard")
        }
        else{
              navigate("/profile")
        }
      

>>>>>>> yagmur-admin-dashboard
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data ||
        error.message ||
        "Login failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <div className="card-body p-4">
          <h2 className="h3 text-center mb-4">Login</h2>

          <form onSubmit={onSubmitHandler} noValidate>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="Enter email"
                required
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Enter password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="d-flex justify-content-between mb-3">
              <Link to="/reset-password" className="text-decoration-none">
                Forgot Password?
              </Link>
              <div>
                Don’t have an account? <Link to="/signup">Sign up</Link>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="form-check mt-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="trustDevice"
                onChange={togglePersist}
                checked={persist}
              />
              <label className="form-check-label" htmlFor="trustDevice">
                Trust This Device
              </label>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
