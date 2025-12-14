import { useEffect, useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getAllUsers, deleteUserById } from "../../api/adminUserApi";

export default function AdminUsers() {
  
    const [users, setUsers] = useState([]);

   function loadUsers() {
    getAllUsers().then(function (data) {
      setUsers(data);
    });
  }

  useEffect(() => {
    loadUsers();
  }, []);


  function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    deleteUserById(id).then(function () {
      const updated = [];
      for (let i = 0; i < users.length; i++) {
        if (users[i].id !== id) {
          updated.push(users[i]);
        }
      }
      setUsers(updated);
    });
  }

let content;

  if (users.length === 0) {
    content = <p>No users found.</p>;
  } else {
    content = (
      <table className="table table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
            <th>Verified</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(function (u) {
            return (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.accountVerified ? "Yes" : "No"}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={function () {
                      handleDelete(u.id);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

 return (
    <div className="container-fluid mt-4">
      <h1 className="mb-4" style={{ fontWeight: 600, color: "#4b0a65" }}>
        Manage Users
      </h1>

      <div className="row">
        <div className="col-md-3 mb-4">
          <AdminSidebar />
        </div>

        <div className="col-md-9">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="mb-3">User List</h4>
              {content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}