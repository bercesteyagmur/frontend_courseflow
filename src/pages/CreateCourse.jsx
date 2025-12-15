// src/pages/CreateCourse.jsx
import React, { useState, useEffect } from "react";
import "./CreateLesson.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import { useNavigate } from "react-router-dom";

export default function CreateCourse() {
    const [courseName, setCourseName] = useState("");
    const [courseDescription, setCourseDescription] = useState("");

    const [skills, setSkills] = useState([]);
    const [selectedSkillId, setSelectedSkillId] = useState(null);
    const [skillSearch, setSkillSearch] = useState("");

    const [isPublic, setIsPublic] = useState(true);
    const [mockContent, setMockContent] = useState("");

    const axiosPrivate = useAxiosPrivate();
    const { auth } = useAuth();
    const navigate = useNavigate();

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

    const handleCreateCourse = async (e) => {
        e.preventDefault();

        if (!courseName.trim()) {
            console.error("Course name is required");
            return;
        }

        if (!courseDescription.trim()) {
            console.error("Course description is required");
            return;
        }

        if (!selectedSkillId) {
            console.error("You must select at least one skill");
            return;
        }

        const token = auth?.accessToken;
        if (!token) {
            console.error("No auth token, cannot determine ownerId");
            return;
        }

        const ownerId = getUserIdFromToken(token);
        if (!ownerId) {
            console.error("Could not extract ownerId from token");
            return;
        }

        try {
            const payload = {
                ownerId,
                courseName: courseName.trim(),
                courseDescription: courseDescription.trim(),                
                skills: [{ skillId: selectedSkillId }],
                public: isPublic,
                mockContent: mockContent.trim(),
            };

            const response = await axiosPrivate.post(
                "/courses/create/course",
                payload
            );

            console.log("Course created, id:", response.data);
            navigate("/dashboard/teacher");
        } catch (err) {
            console.error("Failed to create course:", err);
        }
    };

    const filteredSkills = skills.filter((skill) =>
        (skill.skillName || "")
            .toLowerCase()
            .includes(skillSearch.toLowerCase())
    );

    return (
        <main className="create-lesson-page">
            <div className="container create-lesson-container">
                <h1 className="create-lesson-title">Create Course</h1>

                <form onSubmit={handleCreateCourse}>
                    {/* Course name */}
                    <div className="mb-3">
                        <label className="form-label create-lesson-label">
                            course name
                        </label>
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
                        <label className="form-label create-lesson-label">
                            description
                        </label>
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
                                            <li className="course-item text-muted">
                                                No skills available.
                                            </li>
                                        )}

                                        {filteredSkills.map((skill) => (
                                            <li
                                                key={skill.skillId}
                                                className={`course-item ${selectedSkillId === skill.skillId ? "selected" : ""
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
                                                        <small className="text-muted">
                                                            {skill.skillDescription}
                                                        </small>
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
                        <button type="submit" className="btn btn-primary btn-lg">
                            Create course
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
