import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useTeacherCourseDetails from "../hooks/useTeacherCourseDetails";
import "./CreateLesson.css";

const CONTENT_TYPES = ["text", "image", "video url", "sound url"];

function safeParseBlocks(lessonContent) {
  if (!lessonContent) return [];
  try {
    const parsed = JSON.parse(lessonContent);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((b, idx) => ({
        id: b?.id ?? Date.now() + idx,
        type: typeof b?.type === "string" ? b.type : "text",
        value: typeof b?.value === "string" ? b.value : "",
      }))
      .filter((b) => b.type && typeof b.value === "string");
  } catch {
    // Old lessons might have plain text instead of JSON
    return [{ id: Date.now(), type: "text", value: String(lessonContent) }];
  }
}

export default function EditLesson() {
  const { courseId: courseIdParam, lessonId: lessonIdParam } = useParams();
  const courseId = useMemo(() => Number(courseIdParam), [courseIdParam]);
  const lessonId = useMemo(() => Number(lessonIdParam), [lessonIdParam]);
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();

  const { course, loading: courseLoading } = useTeacherCourseDetails(courseId);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [lessonName, setLessonName] = useState("");
  const [lessonDescription, setLessonDescription] = useState("");
  const [contents, setContents] = useState([]);

  const [selectedType, setSelectedType] = useState("text");
  const [contentValue, setContentValue] = useState("");

  useEffect(() => {
    if (!courseId || !lessonId) return;

    let isMounted = true;
    const controller = new AbortController();

    const fetchLesson = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axiosPrivate.get(
          `/courses/lesson/${courseId}/${lessonId}`,
          { signal: controller.signal }
        );
        if (!isMounted) return;
        const l = res.data;
        setLessonName(l?.lessonName ?? "");
        setLessonDescription(l?.lessonDescription ?? "");
        setContents(safeParseBlocks(l?.lessonContent));
      } catch (err) {
        if (!isMounted) return;
        if (err.code === "ERR_CANCELED") return;
        console.error("Failed to load lesson for editing:", err);
        if (err.response?.status === 403) {
          setError(typeof err.response?.data === "string" ? err.response.data : "You are not authorized to edit this lesson.");
        } else if (err.response?.status === 404) {
          setError("Lesson not found.");
        } else {
          setError("Could not load the lesson. Please try again.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchLesson();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate, courseId, lessonId]);

  const handleAddContent = () => {
    const v = (contentValue || "").trim();
    if (!v) return;
    setContents((prev) => [
      ...prev,
      { id: Date.now(), type: selectedType, value: v },
    ]);
    setContentValue("");
  };

  const handleRemoveContent = (id) => {
    setContents((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateContent = (id, patch) => {
    setContents((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!courseId || !lessonId) return;

    setSaving(true);
    setError("");
    try {
      const payload = {
        courseId,
        lessonId,
        lessonName,
        lessonDescription,
        lessonContent: JSON.stringify(contents),
      };

      await axiosPrivate.put(`/courses/lesson/${lessonId}/update`, payload);
      navigate(`/teacher/courses/${courseId}/lessons/${lessonId}`);
    } catch (err) {
      console.error("Failed to update lesson:", err);
      const serverMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.message;

      if (err.response?.status === 403) {
        setError(serverMsg || "You are not authorized to update this lesson.");
      } else {
        setError(serverMsg || "Failed to update lesson. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const placeholderByType = {
    text: "Write the lesson text here…",
    image: "Paste an image URL (https://... .jpg/.jpeg)",
    "video url": "Paste a YouTube URL",
    "sound url": "Paste a SoundCloud URL",
  };

  return (
    <main className="container py-5" style={{ maxWidth: 1100 }}>
      <div className="container create-lesson-container">
        <div className="mb-3 d-flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => navigate(`/teacher/courses/${courseId}`)}
          >
            ← Back to course
          </button>
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => navigate("/teacher/my-courses")}
          >
            Back to my courses
          </button>
        </div>

        <h1 className="mb-4">Edit Lesson</h1>

        {(loading || courseLoading) && (
          <div className="alert alert-info" role="alert">
            Loading lesson...
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <form onSubmit={handleSubmit}>
            {/* Lesson name */}
            <div className="mb-3">
              <label className="form-label create-lesson-label">lesson name</label>
              <input
                type="text"
                className="form-control create-lesson-input"
                placeholder="Enter lesson name"
                value={lessonName}
                onChange={(e) => setLessonName(e.target.value)}
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="form-label create-lesson-label">description</label>
              <input
                type="text"
                className="form-control create-lesson-input"
                placeholder="Short description"
                value={lessonDescription}
                onChange={(e) => setLessonDescription(e.target.value)}
              />
            </div>

            {/* Course (read-only) */}
            <section className="mb-5">
              <label className="form-label create-lesson-label">course</label>
              <div className="card">
                <div className="card-body">
                  <div className="fw-semibold">
                    {course?.courseName || "Course"} (ID: {courseId})
                  </div>
                  {course?.courseDescription && (
                    <div className="text-muted small">{course.courseDescription}</div>
                  )}
                </div>
              </div>
            </section>

            {/* Existing lesson content editor */}
            <section className="mb-5">
              <p className="create-lesson-label mb-2">lesson Content:</p>

              {contents.length === 0 && (
                <p className="text-muted">No content blocks yet. Add one below.</p>
              )}

              {contents.map((item, index) => (
                <div key={item.id} className="card mb-3">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                      <div className="fw-semibold">Block {index + 1}</div>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemoveContent(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label create-lesson-label">type</label>
                        <select
                          className="form-select"
                          value={item.type}
                          onChange={(e) =>
                            handleUpdateContent(item.id, { type: e.target.value })
                          }
                        >
                          {CONTENT_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-8">
                        <label className="form-label create-lesson-label">value</label>
                        <textarea
                          className="form-control"
                          rows={3}
                          value={item.value}
                          onChange={(e) =>
                            handleUpdateContent(item.id, { value: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Add new content */}
            <section className="mb-5">
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="content-type-card">
                    <p className="content-type-title">select content type ▾</p>
                    <div className="btn-group mb-3">
                      {CONTENT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`btn btn-outline-primary ${
                            selectedType === type ? "active" : ""
                          }`}
                          onClick={() => setSelectedType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-md-8">
                  <div className="content-input-card">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="create-lesson-label mb-0">Content</span>
                      <span className="content-type-pill">
                        {selectedType.toUpperCase()}
                      </span>
                    </div>

                    <textarea
                      className="form-control"
                      rows={6}
                      placeholder={placeholderByType[selectedType]}
                      value={contentValue}
                      onChange={(e) => setContentValue(e.target.value)}
                    />

                    <button
                      type="button"
                      className="btn btn-secondary mt-3"
                      onClick={handleAddContent}
                    >
                      Add content
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <div className="d-flex justify-content-end mt-5">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={saving}
              >
                {saving ? "Saving..." : "Update lesson"}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
