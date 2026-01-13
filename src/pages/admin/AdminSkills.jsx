import { useState, useEffect, useMemo } from "react";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import CreateSkillModal from "../../components/admin/CreateSkillModal";

export default function AdminSkills() {
  const axiosPrivate = useAxiosPrivate();
  const [skills, setSkills] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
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

  useEffect(() => {
    loadSkills();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Manage Skills</h1>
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

      <CreateSkillModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSkillCreated={() => {
          setShowCreateModal(false);
          loadSkills();
        }}
      />
    </div>
  );
}