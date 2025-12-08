// src/pages/CreateLesson.jsx
import React, { useState, useEffect } from "react";
import "./CreateLesson.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import { useNavigate } from "react-router-dom";

export default function CreateLesson() {
    const [lessonName, setLessonName] = useState("");
    const [lessonDescription, setDescription] = useState("");
    const [newCourse, setNewCourse] = useState("");

    const [courses, setCourses] = useState([]);
    const axiosPrivate = useAxiosPrivate();
    const { auth } = useAuth();
    const [selectedCourseId, setSelectedCourseId] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const token = auth?.accessToken;
                if (!token) return;

                const userId = getUserIdFromToken(token);
                if (!userId) return;

                //should be on its own service
                const res = await axiosPrivate.get("/courses/course/list");
                if (Array.isArray(res.data)) {
                    setCourses(res.data);
                } else {
                    setCourses([]);
                }
            } catch (err) {
                console.error("Failed to load courses:", err);
                setCourses([]);
            }
        };

        loadCourses();
    }, [auth, axiosPrivate]);

    // content section state
    const [selectedType, setSelectedType] = useState("text");
    const [contentValue, setContentValue] = useState("");
    const [contents, setContents] = useState([]);

    const handleAddContent = () => {
        if (!contentValue.trim()) return;

        setContents((prev) => [
            ...prev,
            {
                id: Date.now(),
                type: selectedType,
                value: contentValue.trim(),
            },
        ]);
        setContentValue("");
    };

    const handleCreateLesson = async (e) => {
        e.preventDefault();

        if (!selectedCourseId) {
            console.error("No course selected for the lesson");
            return;
        }

        try {
            const payload = {
                lessonName: lessonName,
                lessonDescription,
                courseId: selectedCourseId,
                lessonContent: JSON.stringify(contents),
            };

            const response = await axiosPrivate.post("courses/create/lesson", payload);

            console.log("Lesson created, id:", response.data);
            navigate("/");

        } catch (err) {
            console.error("Failed to create lesson:", err);
        }
    };

    const placeholderByType = {
        text: "Write the lesson text here…",
        image: "Paste an image URL or short description…",
        "video url": "Paste a video URL (YouTube, Vimeo, …)",
        "sound url": "Paste an audio URL…",
    };

    return (
        <main className="create-lesson-page">
            <div className="container create-lesson-container">
                <h1 className="create-lesson-title">Create Lesson</h1>

                <form onSubmit={handleCreateLesson}>
                    {/* Lesson name */}
                    <div className="mb-3">
                        <label className="form-label create-lesson-label">
                            lesson name
                        </label>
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
                        <label className="form-label create-lesson-label">
                            description
                        </label>
                        <input
                            type="text"
                            className="form-control create-lesson-input"
                            placeholder="Short description"
                            value={lessonDescription}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    {/* Courses */}
                    <section className="mb-5">
                        <label className="form-label create-lesson-label">courses</label>

                        <div className="row g-4 align-items-start">
                            <div className="col-md-6">
                                <div className="course-list-card">
                                    <ul className="list-unstyled mb-0">
                                        {courses.length === 0 && (
                                            <li className="course-item text-muted">
                                                You haven’t created any courses yet.
                                            </li>
                                        )}

                                        {courses.map((course) => (
                                            <li
                                                key={course.courseId}
                                                className={`course-item ${selectedCourseId === course.courseId ? "selected" : ""
                                                    }`}
                                                onClick={() => setSelectedCourseId(course.courseId)}
                                                role="button"
                                                tabIndex={0}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter" || e.key === " ") {
                                                        setSelectedCourseId(course.courseId);
                                                    }
                                                }}
                                            >
                                                <div className="d-flex flex-column">
                                                    <strong>{course.courseName}</strong>
                                                    {course.courseDescription && (
                                                        <small className="text-muted">{course.courseDescription}</small>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="col-md-6 d-flex flex-column gap-3">
                                
                                <input
                                    type="text"
                                    className="form-control create-lesson-input"
                                    placeholder="Search for course"
                                    value={newCourse}
                                    onChange={(e) => setNewCourse(e.target.value)}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Lesson text preview  */}
                    <section className="mb-5">
                        <p className="create-lesson-label mb-2">
                            lesson Content:
                        </p>
                        {/* <div className="lesson-preview-box"> */}

                            {contents.length > 0 && (
                            <div className="added-content-list mt-4">
                                {contents.map((item, index) => (
                                    <div key={item.id} className="added-content-item">
                                        <div className="added-content-header">
                                            <span className="added-content-index">
                                                {index + 1}.
                                            </span>
                                            <span className="added-content-type">
                                                {item.type.toUpperCase()}
                                            </span>
                                        </div>
                                        <p className="added-content-body">{item.value}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                          {/* </div> */}
                    </section>

                    {/* CONTENT SECTION */}
                    <section className="mb-5">                  
                        <div className="row g-4">
                            {/* Left: content type selector */}
                            <div className="col-md-4">
                                <div className="content-type-card">
                                    <p className="content-type-title">select content type ▾</p>
                                    <ul className="list-unstyled mb-0">
                                        {["text", "image", "video url", "sound url"].map((type) => (
                                            <li key={type}>
                                                <button
                                                    type="button"
                                                    className={`content-type-btn ${selectedType === type ? "active" : ""
                                                        }`}
                                                    onClick={() => setSelectedType(type)}
                                                >
                                                    {type}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Right: content input */}
                            <div className="col-md-8">
                                <div className="content-input-card">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="create-lesson-label mb-0">Content</span>
                                        <span className="content-type-pill">
                                            {selectedType.toUpperCase()}
                                        </span>
                                    </div>

                                    <textarea
                                        className="form-control content-textarea"
                                        rows={6}
                                        placeholder={placeholderByType[selectedType]}
                                        value={contentValue}
                                        onChange={(e) => setContentValue(e.target.value)}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-purple mt-3"
                                        onClick={handleAddContent}
                                    >
                                    add content
                                    </button>
                                </div>
                            </div>
                        </div>

                        
                    </section>
                    <div className="text-center mb-5">
                        <button type="submit" className="btn btn-create-lesson">
                        create lesson
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
