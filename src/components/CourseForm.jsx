import React, { useEffect, useMemo, useState } from "react";
import "../pages/CreateLesson.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const indentPx = 14;
const isValidHttpsImageUrl = (url) => {
  if (!url) return false;
  const trimmed = String(url).trim();
  // allow optional query strings
  return /^https:\/\/.+\.(png|jpe?g)(\?.*)?$/i.test(trimmed);
};

const flattenSkillTree = (nodes = [], level = 0) =>
  nodes.flatMap((s) => [
    { ...s, _level: level },
    ...flattenSkillTree(s.subSkills || [], level + 1),
  ]);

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
  const [courseImageUrl, setCourseImageUrl] = useState("");

  const [skills, setSkills] = useState([]);
  const [selectedSkillIds, setSelectedSkillIds] = useState([]);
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
    setCourseImageUrl(initialCourse.courseImageUrl ?? "");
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
    const mappedIds = skillArray
      .map((s) => s?.skillId ?? s?.id)
      .filter((id) => id != null);
    setSelectedSkillIds(mappedIds);
  }, [initialCourse]);

  // Load all top-level skills (each may contain subSkills)
  useEffect(() => {
    const loadSkills = async () => {
      try {
        const res = await axiosPrivate.get("/skills/top-level");
        setSkills(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load skills:", err);
        setSkills([]);
      }
    };

    loadSkills();
  }, [axiosPrivate]);

  const flattenedSkills = useMemo(() => flattenSkillTree(skills), [skills]);

  const filteredSkills = useMemo(() => {
    const q = (skillSearch || "").trim().toLowerCase();
    const base = !q
      ? flattenedSkills
      : flattenedSkills.filter((skill) =>
          (skill.skillName || "").toLowerCase().includes(q)
        );
    const seen = new Set();
    return base.filter((s) => {
      if (seen.has(s.skillId)) return false;
      seen.add(s.skillId);
      return true;
    });
  }, [flattenedSkills, skillSearch]);

  const courseImageUrlTrimmed = (courseImageUrl || "").trim();
  const courseImageUrlValid = !courseImageUrlTrimmed ? false : isValidHttpsImageUrl(courseImageUrlTrimmed);
  const courseImageUrlShowError = Boolean(courseImageUrlTrimmed) && !courseImageUrlValid;

  const toggleSkill = (id) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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

    if (!courseImageUrlTrimmed) {
      setSubmitError("Course image URL is required.");
      return;
    }

    if (!courseImageUrlValid) {
      setSubmitError("Course image URL must be a valid https link ending in .png/.jpg/.jpeg");
      return;
    }

    if (!selectedSkillIds.length) {
      setSubmitError("You must select at least one skill.");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit?.({
        courseName: courseName.trim(),
        courseDescription: courseDescription.trim(),
        courseImageUrl: courseImageUrlTrimmed,
        selectedSkillIds,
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

          {/* Course image URL */}
          <div className="mb-4">
            <label className="form-label create-lesson-label">course image (https .png/.jpg/.jpeg)</label>
            <input
              type="url"
              className={`form-control create-lesson-input ${courseImageUrlShowError ? "is-invalid" : ""}`}
              placeholder="https://example.com/course-image.png"
              value={courseImageUrl}
              onChange={(e) => setCourseImageUrl(e.target.value)}
            />
            {courseImageUrlShowError && (
              <div className="invalid-feedback">
                Please enter a valid https image link ending in .png, .jpg, or .jpeg.
              </div>
            )}
            {courseImageUrlValid && (
              <div className="mt-2">
                <img
                  src={courseImageUrlTrimmed}
                  alt="Course preview"
                  style={{ maxWidth: "100%", maxHeight: 180, borderRadius: 8 }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>


          {/* Skills */}
          <section className="mb-5">
            <label className="form-label create-lesson-label">skill</label>

            <div className="row g-4 align-items-start">
              {/* Skill list with sub-skills */}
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
                          selectedSkillIds.includes(skill.skillId) ? "selected" : ""
                        }`}
                        onClick={() => toggleSkill(skill.skillId)}
                        role="button"
                        tabIndex={0}
                        style={{ paddingLeft: `${(skill._level || 0) * indentPx}px` }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            toggleSkill(skill.skillId);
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
                <div className="text-muted small">
                  Tip: sub-skills are shown indented. Click to select multiple.
                </div>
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
