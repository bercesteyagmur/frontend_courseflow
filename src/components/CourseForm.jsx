import React, { useEffect, useMemo, useState } from "react";
import "../pages/CreateLesson.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const CourseForm = ({
  title,
  submitText,
  initialCourse,
  onSubmit,
  onCancel,
}) => {
  const axiosPrivate = useAxiosPrivate();

  const [courseName, setCourseName] = useState("");
  const [courseDescription, setCourseDescription] = useState("");

  const [skills, setSkills] = useState([]);
  const [selectedSkillId, setSelectedSkillId] = useState(null);
  const [skillSearch, setSkillSearch] = useState("");

  const [isPublic, setIsPublic] = useState(true);
  const [mockContent, setMockContent] = useState("");

  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill 
  useEffect(() => {
    if (!initialCourse) return;
    setCourseName(initialCourse.courseName ?? "");
    setCourseDescription(initialCourse.courseDescription ?? "");
    setIsPublic(
      typeof initialCourse.isPublic === "boolean" ? initialCourse.isPublic : true
    );
    setMockContent(initialCourse.mockContent ?? "");

    // Pick the skill
    const skillArray = Array.isArray(initialCourse.skills)
      ? initialCourse.skills
      : initialCourse.skills
      ? Array.from(initialCourse.skills)
      : [];
    const firstSkill = skillArray[0];
    const firstSkillId = firstSkill?.skillId ?? firstSkill?.id ?? null;
    setSelectedSkillId(firstSkillId);
  }, [initialCourse]);

  // Load and sort all skills
  useEffect(() => {
    const loadSkills = async () => {
      try {
        const res = await axiosPrivate.get("/skills/list");

        if (Array.isArray(res.data)) {
          const sorted = [...res.data].sort((a, b) =>
            (a.skillName || "").localeCompare(b.skillName || "", undefined, {
              sensitivity: "base",
            })
          );
          setSkills(sorted);
        } else {
          setSkills([]);
        }
      } catch (err) {
        console.error("Failed to load skills:", err);
        setSkills([]);
      }
    };

    loadSkills();
  }, [axiosPrivate]);

  const filteredSkills = useMemo(() => {
    const q = (skillSearch || "").trim().toLowerCase();
    if (!q) return skills;
    return skills.filter((skill) =>
      (skill.skillName || "").toLowerCase().includes(q)
    );
  }, [skills, skillSearch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!courseName.trim()) {
      setSubmitError("Course name is required.");
      return;
    }

    if (!courseDescription.trim()) {
      setSubmitError("Course description is required.");
      return;
    }

    if (!selectedSkillId) {
      setSubmitError("You must select at least one skill.");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit?.({
        courseName: courseName.trim(),
        courseDescription: courseDescription.trim(),
        selectedSkillId,
        isPublic,
        mockContent: mockContent.trim(),
      });
    } catch (err) {
      console.error("Course submit failed:", err);
      setSubmitError(err?.message || "Failed to submit course.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="create-lesson-page">
      <div className="container create-lesson-container">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <h1 className="create-lesson-title">{title}</h1>
          {onCancel && (
            <button
              type="button"
              className="btn btn-link"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>

        {submitError && (
          <div className="alert alert-warning" role="alert">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Course name */}
          <div className="mb-3">
            <label className="form-label create-lesson-label">course name</label>
            <input
              type="text"
              className="form-control create-lesson-input"
              placeholder="Enter course name"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
            />
          </div>

          {/* Course description */}
          <div className="mb-4">
            <label className="form-label create-lesson-label">description</label>
            <input
              type="text"
              className="form-control create-lesson-input"
              placeholder="Short description"
              value={courseDescription}
              onChange={(e) => setCourseDescription(e.target.value)}
            />
          </div>

          {/* Skills */}
          <section className="mb-5">
            <label className="form-label create-lesson-label">skill</label>

            <div className="row g-4 align-items-start">
              {/* Skill list */}
              <div className="col-md-6">
                <div className="course-list-card">
                  <ul className="list-unstyled mb-0">
                    {skills.length === 0 && (
                      <li className="course-item text-muted">No skills available.</li>
                    )}

                    {filteredSkills.map((skill) => (
                      <li
                        key={skill.skillId}
                        className={`course-item ${
                          selectedSkillId === skill.skillId ? "selected" : ""
                        }`}
                        onClick={() => setSelectedSkillId(skill.skillId)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setSelectedSkillId(skill.skillId);
                          }
                        }}
                      >
                        <div className="d-flex flex-column">
                          <strong>{skill.skillName}</strong>
                          {skill.skillDescription && (
                            <small className="text-muted">{skill.skillDescription}</small>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skill search/filter */}
              <div className="col-md-6 d-flex flex-column gap-3">
                <input
                  type="text"
                  className="form-control create-lesson-input"
                  placeholder="Search for skill"
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Public flag */}
          <div className="mb-4 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="courseIsPublic"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            />
            <label
              className="form-check-label create-lesson-label"
              htmlFor="courseIsPublic"
            >
              public course
            </label>
          </div>

          {/* Mock content */}
          <div className="mb-4">
            <label className="form-label create-lesson-label">
              mock content (optional)
            </label>
            <textarea
              className="form-control content-textarea"
              rows={3}
              placeholder="Any mock content or notes..."
              value={mockContent}
              onChange={(e) => setMockContent(e.target.value)}
            />
          </div>

          {/* Submit */}
          <div className="text-center mb-5">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={submitting}
            >
              {submitting ? "Saving..." : submitText}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CourseForm;
