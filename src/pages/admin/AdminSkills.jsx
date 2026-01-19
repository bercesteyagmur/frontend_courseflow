import { useState, useEffect, useMemo } from "react";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import CreateSkillModal from "../../components/admin/CreateSkillModal";
import EditSkillModal from "../../components/admin/EditSkillModal";
import AdminSidebar from "../../components/admin/AdminSidebar";

export default function AdminSkills() {
  const axiosPrivate = useAxiosPrivate();
  const [skills, setSkills] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [loading, setLoading] = useState(false);

  // Create a lookup map for skill names by ID
  const skillNameById = useMemo(() => {
    const map = {};
    skills.forEach((skill) => {
      map[skill.skillId] = skill.skillName;
    });
    return map;
  }, [skills]);

  // Helper to get skill name by ID
  const getSkillName = (id) => skillNameById[id] || `Unknown (${id})`;

  const loadSkills = async () => {
    setLoading(true);
    try {
      const res = await axiosPrivate.get("/skills/list");
      setSkills(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load skills:", err);
      setSkills([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (skillId) => {
    const confirmed = window.confirm(
      "Delete this skill? Child skills (if any) will also be removed. If this Skills is used by a Course, Deletion is not possible"
    );
    if (!confirmed) return;

    try {
      await axiosPrivate.post(`/skills/delete/${skillId}`);
      await loadSkills();
    } catch (err) {
      console.error("Failed to delete skill:", err);
    }
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingSkill(null);
  };

  useEffect(() => {
    loadSkills();
  }, []);

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left sidebar with admin links */}
        <div className="col-md-3 mb-4">
          <AdminSidebar />
        </div>

        {/* Main content area */}
        <div className="col-md-9">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="mb-0">Manage Skills</h4>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowCreateModal(true)}
                >
                  + Create Skill
                </button>
              </div>

              {loading ? (
                <p>Loading skills...</p>
              ) : skills.length === 0 ? (
                <p className="text-muted">No skills found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Parent Skill</th>
                        <th>Prerequisites</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {skills.map((skill) => (
                        <tr key={skill.skillId}>
                          <td>{skill.skillName}</td>
                          <td>{skill.skillDescription}</td>
                          <td>
                            {skill.parentSkillId
                              ? getSkillName(skill.parentSkillId)
                              : "—"}
                          </td>
                          <td>
                            {skill.prerequisiteIds && skill.prerequisiteIds.length > 0
                              ? skill.prerequisiteIds.map(getSkillName).join(", ")
                              : "—"}
                          </td>
                          <td className="text-end">
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => handleEdit(skill)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(skill.skillId)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <CreateSkillModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSkillCreated={() => {
          setShowCreateModal(false);
          loadSkills();
        }}
      />

      <EditSkillModal
        isOpen={showEditModal}
        onClose={handleCloseEditModal}
        onSkillUpdated={() => {
          handleCloseEditModal();
          loadSkills();
        }}
        skill={editingSkill}
      />
    </div>
  );
}