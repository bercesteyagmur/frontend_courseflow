import { NavLink } from "react-router-dom";
import { 
  FiHome, 
  FiUsers, 
  FiBook, 
  FiTag, 
  FiActivity, 
  FiAlertCircle 
} from "react-icons/fi";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";

export default function AdminSidebar() {

  const [newReports,setNewReports] = useState(0);
  // simple mock number for new reports
  // later this will come from backend

  const axiosPrivate = useAxiosPrivate();


  const fetchNewReports = async () => {
    try{
        const response = await axiosPrivate.get('/report/all/count');
        setNewReports(response.data);
    }catch(error){
        console.log(error);
    }
  };

  useEffect(()=>{
      fetchNewReports();
  },[])


  const navItems = [
    {
      to: "/admin/dashboard",
      icon: FiHome,
      label: "Overview",
      description: "Dashboard overview"
    },
    {
      to: "/admin/users",
      icon: FiUsers,
      label: "Manage Users",
      description: "User management"
    },
    {
      to: "/admin/courses",
      icon: FiBook,
      label: "Manage Courses",
      description: "Course management"
    },
    {
      to: "/admin/skills",
      icon: FiTag,
      label: "Manage Skills",
      description: "Skills management"
    },
    {
      to: "/admin/active-users",
      icon: FiActivity,
      label: "Active Users",
      description: "View active users"
    },
    {
      to: "/admin/course-moderation",
      icon: FiAlertCircle,
      label: "Course Moderation",
      description: "Review flagged content",
      badge: newReports 
    }
  ];

  return (
    <div 
      className="card border-0 shadow-sm" 
      style={{ 
        borderRadius: '12px',
        position: 'sticky',
        top: '20px'
      }}
    >  
      <div className="list-group list-group-flush">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 px-4 ${
                  isActive ? 'active' : ''
                }`
              }
              style={({ isActive }) => ({
                borderLeft: isActive ? '4px solid #0d6efd' : '4px solid transparent',
                transition: 'all 0.2s ease-in-out',
                position: 'relative'
              })}
            >
              <Icon 
                size={20} 
                style={{ 
                  flexShrink: 0,
                  opacity: 0.8 
                }} 
              />
              
              <div className="flex-grow-1">
                <div className="fw-semibold">{item.label}</div>
                <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>
                  {item.description}
                </small>
              </div>

              {item.badge && item.badge > 0 && (
                <span
                  className="badge bg-danger rounded-circle d-flex justify-content-center align-items-center"
                  style={{
                    width: "24px",
                    height: "24px",
                    fontSize: "0.7rem",
                    fontWeight: "600",
                    flexShrink: 0
                  }}
                >
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      <div 
        className="card-footer bg-light text-center py-2" 
        style={{ 
          borderTop: '1px solid #e9ecef',
          borderRadius: '0 0 12px 12px'
        }}
      >
        <small className="text-muted">v1.0.0</small>
      </div>
    </div>
  );
}