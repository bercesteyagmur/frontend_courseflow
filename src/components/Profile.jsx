import React from "react";
import useAuth from "../hooks/useAuth";

export const Profile = () => {
  const { auth } = useAuth();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">User Profile</h2>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">
                  <strong>Email:</strong>
                </label>
                <p className="form-control-plaintext">{auth?.email || "Not available"}</p>
              </div>
              
              <div className="mb-3">
                <label className="form-label">
                  <strong>Roles:</strong>
                </label>
                <p className="form-control-plaintext">
                  {auth?.roles?.length > 0 ? auth.roles.join(", ") : "No roles assigned"}
                </p>
              </div>
              
              <div className="mb-3">
                <label className="form-label">
                  <strong>Status:</strong>
                </label>
                <p className="form-control-plaintext">
                  <span className="badge bg-success">Active</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};