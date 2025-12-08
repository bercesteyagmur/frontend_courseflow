import { useEffect, useState } from "react";
import { ReportsTable } from "../components/ReportsTable";
import { AlertCircle } from "lucide-react";
import { ReportFilters } from "../components/ReportFilters";
import { getAllReports } from "../api/adminService";
import useAuth from "../hooks/useAuth";

export function ReportsManagement() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const { auth } = useAuth();

  const handleFilter = (filters) => {
    let filtered = [...reports];

    if (filters.status) {
      filtered = filtered.filter((r) => r.status === filters.status);
    }
    if (filters.type) {
      filtered = filtered.filter((r) => r.type === filters.type);
    }
    if (filters.severity) {
      filtered = filtered.filter((r) => r.severity === filters.severity);
    }
    if (filters.targetType) {
      filtered = filtered.filter((r) => r.targetType === filters.targetType);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.reporter.name.toLowerCase().includes(searchLower) ||
          r.reporter.email.toLowerCase().includes(searchLower) ||
          r.message.toLowerCase().includes(searchLower)
      );
    }

    setFilteredReports(filtered);
  };

  const formatDate = (dateArray) => {
    if (!dateArray || !Array.isArray(dateArray)) return "N/A";

    const [year, month, day, hour, minute, second] = dateArray;
    const date = new Date(year, month - 1, day, hour, minute, second);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    const fetchReports = async () => {
      const response = await getAllReports(auth.accessToken);

      // Transform the data to match frontend expectations
      const transformedReports = response.data.map((report) => ({
        ...report,
        severity: report.severity.toLowerCase(),
        status: report.status.toLowerCase(),
        targetType: report.targetType.toLowerCase(),
        createdAt: formatDate(report.createdAt),
      }));
      setReports(transformedReports);
      setFilteredReports(transformedReports);
    };

    fetchReports();
  }, [auth.accessToken]);

  const handleStatusChange = (reportId, newStatus) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: newStatus } : report
      )
    );
    setFilteredReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: newStatus } : report
      )
    );
  };

  const stats = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "pending").length,
    underReview: reports.filter((r) => r.status === "under_review").length,
    resolved: reports.filter((r) => r.status === "resolved").length,
    critical: reports.filter((r) => r.severity === "critical").length,
  };

  return (
    <div className="reportsPage">
      {/* Header */}
      <header className="header">
        <div className="headerInner">
          <div className="headerContent">
            <div className="headerTitle">
              <h1>Reports Management</h1>
              <p>Monitor and manage user reports across your platform</p>
            </div>
            <div className="criticalBadge">
              <AlertCircle />
              <span>{stats.critical} Critical</span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="statsContainer">
        <div className="statsGrid">
          <div className="statCard total">
            <div>Total Reports</div>
            <div>{stats.total}</div>
          </div>
          <div className="statCard pending">
            <div>Pending</div>
            <div>{stats.pending}</div>
          </div>
          <div className="statCard underReview">
            <div>Under Review</div>
            <div>{stats.underReview}</div>
          </div>
          <div className="statCard resolved">
            <div>Resolved</div>
            <div>{stats.resolved}</div>
          </div>
          <div className="statCard critical">
            <div>Critical Issues</div>
            <div>{stats.critical}</div>
          </div>
        </div>
      </div>

      {/* Filters and Table */}
      <div className="tableContainer">
        <div className="tableCard">
          <ReportFilters onFilter={handleFilter} />
          <ReportsTable
            reports={filteredReports}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </div>
  );
}
