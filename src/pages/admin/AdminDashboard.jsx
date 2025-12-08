import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminCards from "../../components/admin/AdminCards.jsx";
import AdminActivityLog from "../../components/admin/AdminActivityLog.jsx";

export default function AdminDashboard() {

  // simple test data for activity log
  const logs = [
  { text: "Course Java was deleted", time: "2 min ago", type: "courses" },
  { text: "User Joshua was suspended", time: "10 min ago", type: "users" },
  { text: "Feedback #42 marked as reviewed", time: "30 min ago", type: "feedback" },
];

  const userChart = [
    { value: 100 }, { value: 110 }, { value: 120 }, { value: 142 }
  ];

  const courseChart = [
    { value: 30 }, { value: 31 }, { value: 35 }, { value: 38 }
  ];

  const activeChart = [
    { value: 40 }, { value: 50 }, { value: 55 }, { value: 61 }
  ];


  return (
    <div className="container-fluid mt-4">

      {/* Page title */}
      <h1 className="mb-4" style={{ fontWeight: 600, color: "#4b0a65" }}>
        Admin Dashboard
      </h1>

      <div className="row">

        {/* Left sidebar with admin links */}
        <div className="col-md-3 mb-4">
          <AdminSidebar />
        </div>

        {/* Main admin area */}
        <div className="col-md-9">
          <div className="card shadow-sm">
            <div className="card-body">

              {/* Welcome text */}
              <h4 className="mb-3">Welcome Admin</h4>

              {/* Cards */}
              <div className="row mt-4">

                <AdminCards
                  title="Total Users"
                  value={142}
                  preview={<p>Last new user: Sarah W.</p>}
                  chartData={userChart}
                />

                <AdminCards
                  title="Total Courses"
                  value={38}
                  preview={<p>Newest course: Python Basics</p>}
                  chartData={courseChart}
                />

                <AdminCards
                  title="Active Students (Last 7 Days)"
                  value={61}
                  preview={<p>Most active: Michael K.</p>}
                  chartData={activeChart}
                />


              </div>

              {/* Logs */}
              <AdminActivityLog logs={logs} />

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
