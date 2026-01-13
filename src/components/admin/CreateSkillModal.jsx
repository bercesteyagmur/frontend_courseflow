import { useState, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";

export default function CreateSkillModal({
  isOpen,
  onClose,
  onSkillCreated,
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
        prerequisiteIds: prerequisiteIds.length > 0 ? prerequisiteIds : null,
      };

      await axiosPrivate.post("/skills/create", payload);
      onSkillCreated();
      handleClose();
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || "Failed to create skill";
      setError(errorMessage);
      console.error("Failed to create skill:", err);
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

  return (
    <Modal show={isOpen} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Create New Skill</Modal.Title>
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
              {availableSkills.map((skill) => (
                <option key={skill.skillId} value={skill.skillId}>
                  {skill.skillName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Prerequisites (Optional)</Form.Label>
            <div style={{ maxHeight: "200px", overflowY: "auto", border: "1px solid #dee2e6", borderRadius: "4px", padding: "8px" }}>
              {availableSkills
                .filter((s) => s.skillId !== parentSkillId)
                .map((skill) => (
                  <Form.Check
                    key={skill.skillId}
                    type="checkbox"
                    id={`prereq-${skill.skillId}`}
                    label={skill.skillName}
                    checked={prerequisiteIds.includes(skill.skillId)}
                    onChange={() => togglePrerequisite(skill.skillId)}
                    disabled={saving}
                  />
                ))}
              {availableSkills.length === 0 && (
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
        <Button
          variant="secondary"
          onClick={handleClose}
          disabled={saving}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Creating..." : "Create Skill"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}