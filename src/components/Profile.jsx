import React from "react";
import useAuth from "../hooks/useAuth";
import { FiUser, FiMail, FiShield, FiCheckCircle } from "react-icons/fi";

export const Profile = () => {
  const { auth } = useAuth();

  return (
    <div className="container mt-5" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          {/* Profile Header */}
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex align-items-center justify-content-center mb-3"
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: '#0d6efd',
                color: 'white'
              }}
            >
              <FiUser size={40} />
            </div>
            <h1 className="h3 mb-1" style={{ fontWeight: '600' }}>Your Profile</h1>
            <p className="text-muted">View your account information</p>
          </div>

          {/* Profile Card */}
          <div 
            className="card border-0 shadow-sm" 
            style={{ borderRadius: '12px', overflow: 'hidden' }}
          >
            <div 
              className="card-header bg-white py-3 px-4" 
              style={{ borderBottom: '1px solid #e9ecef' }}
            >
              <h2 className="h5 mb-0 d-flex align-items-center gap-2">
                <FiUser size={20} className="text-primary" />
                Account Details
              </h2>
            </div>
            
            <div className="card-body p-4">
              {/* Email Section */}
              <div className="mb-4">
                <label className="form-label text-muted small mb-2 d-flex align-items-center gap-2">
                  <FiMail size={16} />
                  Email Address
                </label>
                <div 
                  className="p-3 rounded" 
                  style={{ 
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #e9ecef'
                  }}
                >
                  <p className="mb-0" style={{ fontSize: '1rem', fontWeight: '500' }}>
                    {auth?.email || (
                      <span className="text-muted">Not available</span>
                    )}
                  </p>
                </div>
              </div>
              
              {/* Roles Section */}
              <div className="mb-4">
                <label className="form-label text-muted small mb-2 d-flex align-items-center gap-2">
                  <FiShield size={16} />
                  User Roles
                </label>
                <div 
                  className="p-3 rounded" 
                  style={{ 
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #e9ecef'
                  }}
                >
                  {auth?.roles?.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {auth.roles.map((role, index) => (
                        <span 
                          key={index}
                          className="badge bg-primary"
                          style={{ 
                            padding: '6px 12px',
                            fontSize: '0.875rem',
                            fontWeight: '500'
                          }}
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mb-0 text-muted">No roles assigned</p>
                  )}
                </div>
              </div>
              
              {/* Status Section */}
              <div className="mb-0">
                <label className="form-label text-muted small mb-2 d-flex align-items-center gap-2">
                  <FiCheckCircle size={16} />
                  Account Status
                </label>
                <div 
                  className="p-3 rounded" 
                  style={{ 
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #e9ecef'
                  }}
                >
                  <span 
                    className="badge bg-success d-inline-flex align-items-center gap-1"
                    style={{ 
                      padding: '6px 12px',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}
                  >
                    <FiCheckCircle size={14} />
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Actions (Optional - for future enhancements) */}
            <div 
              className="card-footer bg-light py-3 px-4" 
              style={{ borderTop: '1px solid #e9ecef' }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  Last updated: {new Date().toLocaleDateString()}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};