// components/dashboard/TeacherTestManagement.tsx
import { useEffect, useState } from "react";

import {
  getMyTests,
  publishTest,
  unpublishTest,
} from "../../api/shortTestService";
import EditTestModal from "../tests/EditTestModal";
import { TestDto } from "../../types/testsTypes";

export default function TeacherTestManagement() {
  const [tests, setTests] = useState<TestDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editingTest, setEditingTest] = useState<TestDto | null>(null);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const testList = await getMyTests();
        if (!alive) return;
        setTests(testList || []);
      } catch (err) {
        if (!alive) return;
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load tests";
        setError(errorMessage);
        console.error("Error fetching tests:", err);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const handleTogglePublish = async (
    testId: number,
    currentStatus: boolean
  ): Promise<void> => {
    try {
      if (currentStatus) {
        await unpublishTest(testId);
      } else {
        await publishTest(testId);
      }
      const updatedTests = await getMyTests();
      setTests(updatedTests || []);
    } catch (err) {
      console.error("Error toggling test status:", err);
      alert("Failed to update test status. Please try again.");
    }
  };

  const handleEdit = (test: TestDto) => {
    setEditingTest(test);
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingTest(null);
  };

  const handleTestUpdated = async () => {
    const updatedTests = await getMyTests();
    setTests(updatedTests || []);
  };

  const publishedTests = tests.filter((test) => test.isAvailable === true);
  const unpublishedTests = tests.filter(
    (test) => test.isAvailable === false || test.isAvailable === null
  );

  if (error) {
    return (
      <section style={{ marginTop: "1.25rem", marginBottom: "1.5rem" }}>
        <p style={{ color: "crimson" }}>Error loading tests: {error}</p>
      </section>
    );
  }

  return (
    <>
      <section style={{ marginTop: "1.25rem", marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ margin: 0 }}>Published Tests</h3>
        </div>

        {loading ? (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            Loading tests...
          </p>
        ) : publishedTests.length > 0 ? (
          <div className="grid grid-3" style={{ marginTop: "0.5rem" }}>
            {publishedTests.map((test) => (
              <div key={test.id} className="card">
                <div className="card-body">
                  <h5 className="card-title">{test.title}</h5>
                  {test.description && (
                    <p className="card-text text-muted small">
                      {test.description}
                    </p>
                  )}
                  <div className="d-flex gap-2 mt-2">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleEdit(test)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleTogglePublish(test.id, true)}
                    >
                      Unpublish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            No published tests yet.
          </p>
        )}
      </section>

      <section style={{ marginTop: "1.25rem", marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ margin: 0 }}>Unpublished Tests</h3>
        </div>

        {loading ? (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            Loading tests...
          </p>
        ) : unpublishedTests.length > 0 ? (
          <div className="grid grid-3" style={{ marginTop: "0.5rem" }}>
            {unpublishedTests.map((test) => (
              <div key={test.id} className="card">
                <div className="card-body">
                  <h5 className="card-title">{test.title}</h5>
                  {test.description && (
                    <p className="card-text text-muted small">
                      {test.description}
                    </p>
                  )}
                  <div className="d-flex gap-2 mt-2">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleEdit(test)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleTogglePublish(test.id, false)}
                    >
                      Publish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            No unpublished tests yet.
          </p>
        )}
      </section>

      <EditTestModal
        isOpen={showEditModal}
        onClose={handleCloseEditModal}
        test={editingTest}
        onTestUpdated={handleTestUpdated}
      />
    </>
  );
}
