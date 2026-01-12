import React, { useState, useEffect, useCallback } from "react";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import { ModerationModal } from "../../components/admin/ModerationModal";
import "./AdminCourseModeration.css";
import { ReportCard } from "./ReportCard";
import AdminSidebar from "../../components/admin/AdminSidebar";

const API_BASE_URL = "http://localhost:8080";

const reportApi = {
  getAllReports: async (accessToken) => {
    const response = await axios.get(`${API_BASE_URL}/report/all`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response.data;
  },

  getReportsByStatus: async ({ status, accessToken }) => {
    const response = await axios.get(
      `${API_BASE_URL}/report/status/${status}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    return response.data;
  },

  getStats: async (accessToken) => {
    const response = await axios.get(`${API_BASE_URL}/report/stats`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response.data;
  },

  moderateReport: async (reportId, moderationData, accessToken) => {
    const response = await axios.put(
      `${API_BASE_URL}/report/moderate/${reportId}`,
      moderationData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  },
};

export default function AdminCourseModerationPage() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("PENDING");
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    pendingCount: 0,
    resolvedCount: 0,
    totalCount: 0,
  });
  const { auth } = useAuth();

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await reportApi.getReportsByStatus({
        status: filter,
        accessToken: auth.accessToken,
      });
      setReports(data);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching reports:", err);
    } finally {
      setLoading(false);
    }
  }, [filter, auth.accessToken]);

  const fetchStats = useCallback(async () => {
    try {
      const data = await reportApi.getStats(auth.accessToken);
      setStats(data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  }, [auth.accessToken]);

  useEffect(() => {
    fetchReports();
    fetchStats();
  }, [fetchReports, fetchStats]);

  const handleModerate = async (reportId, action, moderationNote) => {
    try {
      setLoading(true);
      await reportApi.moderateReport(
        reportId,
        { action: action, moderationNote: moderationNote },
        auth.accessToken
      );
      await fetchReports();
      await fetchStats();
      setSelectedReport(null);
      alert("Report moderated successfully!");
    } catch (err) {
      alert("Error moderating report: " + err.message);
      console.error("Error moderating report:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-3 mb-4">
          <AdminSidebar />
        </div>

        <div className="col-md-9">
          <div className="page">
            <header className="header">
              <h1>Course Moderation</h1>
              <p>Review and take action on reported courses</p>
            </header>

            <div className="stats-bar">
              <div className="stat-card pending">
                <div className="stat-number">{stats.pendingCount}</div>
                <div className="stat-label">Pending Reports</div>
              </div>
              <div className="stat-card resolved">
                <div className="stat-number">{stats.resolvedCount}</div>
                <div className="stat-label">Resolved Reports</div>
              </div>
              <div className="stat-card total">
                <div className="stat-number">{stats.totalCount}</div>
                <div className="stat-label">Total Reports</div>
              </div>
            </div>

            <div className="filter-tabs">
              <button
                className={filter === "PENDING" ? "tab-active" : "tab"}
                onClick={() => setFilter("PENDING")}
              >
                Pending ({stats.pendingCount})
              </button>
              <button
                className={filter === "RESOLVED" ? "tab-active" : "tab"}
                onClick={() => setFilter("RESOLVED")}
              >
                Resolved ({stats.resolvedCount})
              </button>
            </div>

            {loading && <div className="loading">Loading reports...</div>}

            {error && (
              <div className="error">
                Error: {error}
                <button onClick={fetchReports}>Retry</button>
              </div>
            )}

            {!loading && !error && (
              <div className="reports-container">
                {reports.length === 0 ? (
                  <div className="empty-state">
                    <p>No {filter.toLowerCase()} reports</p>
                  </div>
                ) : (
                  reports.map((report) => (
                    <ReportCard
                      key={report.id}
                      report={report}
                      onTakeAction={() => setSelectedReport(report)}
                    />
                  ))
                )}
              </div>
            )}

            {selectedReport && (
              <ModerationModal
                report={selectedReport}
                onCancel={() => setSelectedReport(null)}
                onSubmit={handleModerate}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
