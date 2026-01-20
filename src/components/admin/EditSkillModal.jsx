import { useState, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";

export default function EditSkillModal({
  isOpen,
  onClose,
  onSkillUpdated,
  skill,
}) {
  const axiosPrivate = useAxiosPrivate();
  const [skillName, setSkillName] = useState("");
  const [skillDescription, setSkillDescription] = useState("");
  const [parentSkillId, setParentSkillId] = useState(null);
  const [prerequisiteIds, setPrerequisiteIds] = useState([]);
  const [availableSkills, setAvailableSkills] = useState([]);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  // Load available skills when modal opens
  useEffect(() => {
    const loadSkills = async () => {
      if (!isOpen) return;

      try {
        const res = await axiosPrivate.get("/skills/list");
        setAvailableSkills(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load skills:", err);
        setAvailableSkills([]);
      }
    };

    loadSkills();
  }, [isOpen, axiosPrivate]);

  // Populate form when skill changes
  useEffect(() => {
    if (skill && isOpen) {
      setSkillName(skill.skillName || "");
      setSkillDescription(skill.skillDescription || "");
      setParentSkillId(skill.parentSkillId || null);
      setPrerequisiteIds(
        skill.prerequisiteIds ? Array.from(skill.prerequisiteIds) : []
      );
      setError(null);
    }
  }, [skill, isOpen]);

  const handleClose = () => {
    setSkillName("");
    setSkillDescription("");
    setParentSkillId(null);
    setPrerequisiteIds([]);
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    setError(null);

    if (!skillName.trim()) {
      setError("Skill name is required");
      return;
    }

    if (!skillDescription.trim()) {
      setError("Skill description is required");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        skillName: skillName.trim(),
        skillDescription: skillDescription.trim(),
        parentSkillId: parentSkillId || null,
        prerequisiteIds: prerequisiteIds || [],
      };

      await axiosPrivate.put(`/skills/update/${skill.skillId}`, payload);
      onSkillUpdated();
      handleClose();
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || "Failed to update skill";
      setError(errorMessage);
      console.error("Failed to update skill:", err);
    } finally {
      setSaving(false);
    }
  };

  const togglePrerequisite = (skillId) => {
    setPrerequisiteIds((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId]
    );
  };

  // Filter out the current skill from available options
  const filteredSkills = availableSkills.filter(
    (s) => s.skillId !== skill?.skillId
  );

  return (
    <Modal show={isOpen} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Skill</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Skill Name *</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter skill name"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter skill description"
              value={skillDescription}
              onChange={(e) => setSkillDescription(e.target.value)}
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Parent Skill (Optional)</Form.Label>
            <Form.Select
              value={parentSkillId || ""}
              onChange={(e) =>
                setParentSkillId(e.target.value ? Number(e.target.value) : null)
              }
              disabled={saving}
            >
              <option value="">None</option>
              {filteredSkills.map((s) => (
                <option key={s.skillId} value={s.skillId}>
                  {s.skillName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Prerequisites (Optional)</Form.Label>
            <div
              style={{
                maxHeight: "200px",
                overflowY: "auto",
                border: "1px solid #dee2e6",
                borderRadius: "4px",
                padding: "8px",
              }}
            >
              {filteredSkills.map((s) => (
                  <Form.Check
                    key={s.skillId}
                    type="checkbox"
                    id={`edit-prereq-${s.skillId}`}
                    label={s.skillName}
                    checked={prerequisiteIds.includes(s.skillId)}
                    onChange={() => togglePrerequisite(s.skillId)}
                    disabled={saving}
                  />
                ))}
              {filteredSkills.length === 0 && (
                <div className="text-muted small">No skills available</div>
              )}
            </div>
            <Form.Text className="text-muted">
              Select skills that must be acquired before this one
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} disabled={saving}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}