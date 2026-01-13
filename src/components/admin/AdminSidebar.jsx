import { NavLink } from "react-router-dom";

export default function AdminSidebar() {

  // simple mock number for new reports
  // later this will come from backend
  const newReports = 3; // example: 3 new report items

  return (
    <div className="list-group shadow-sm">

      {/* go to dashboard */}
      <NavLink 
        to="/admin/dashboard" 
        className="list-group-item list-group-item-action"
      >
        Overview
      </NavLink>

      {/* manage users page */}
      <NavLink 
        to="/admin/users" 
        className="list-group-item list-group-item-action"
      >
        Manage Users
      </NavLink>

      {/* manage courses page */}
      <NavLink 
        to="/admin/courses" 
        className="list-group-item list-group-item-action"
      >
        Manage Courses
      </NavLink>

      {/* manage skills page */}
      <NavLink 
        to="/admin/skills" 
        className="list-group-item list-group-item-action"
      >
        Manage Skills
      </NavLink>

      <NavLink
        to="/admin/active-users"
        className="list-group-item list-group-item-action"
      >
        Active Users
      </NavLink>


      {/* reports page with a red badge for new reports */}
      <NavLink
        to="/admin/course-moderation"
        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
      >
        Course moderation

        {/* red badge shown only if we have new reports */}
        {newReports > 0 && (
          <span
            className="badge bg-danger"
            style={{
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "0.75rem"
            }}
          >
            {newReports}
          </span>
        )}
      </NavLink>

      


    </div>
  );
}
