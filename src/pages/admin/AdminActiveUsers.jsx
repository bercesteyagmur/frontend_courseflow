// src/pages/admin/AdminActiveUsers.jsx
import { useEffect, useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getAllUsers, getActiveUsersLast7Days } from "../../api/adminUserApi";

export default function AdminActiveUsers() {
  const [users, setUsers] = useState([]);
  const [activeIds, setActiveIds] = useState(new Set());

  useEffect(() => {
    async function load() {
      const [all, active] = await Promise.all([
        getAllUsers(),
        getActiveUsersLast7Days(),
      ]);

      setUsers(all);
      setActiveIds(new Set(active.map((u) => u.id)));
    }

    load();
  }, []);

  function renderLastLogin(u) {
    if (!u.lastLogin) return "-";
      return u.lastLogin;
  }

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-3 mb-4">
          <AdminSidebar />
        </div>

        <div className="col-md-9">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="mb-3">Active Users (Last 7 Days)</h4>

              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Verified</th>
                    <th>Status</th>
                    <th>Last login</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => {
                    const isActive = activeIds.has(u.id);

                    return (
                      <tr
                        key={u.id}
                        className={isActive ? "active-row" : "inactive-row"}
                      >
                        <td>{u.id}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                        <td>{u.accountVerified ? "Yes" : "No"}</td>
                        <td>
                          <span
                            className={
                              "badge " +
                              (isActive
                                ? "bg-success"
                                : "bg-warning text-dark")
                            }
                          >
                            {isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td>{renderLastLogin(u)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {users.length == 0 && <p>No users found</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
