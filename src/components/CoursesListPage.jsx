import React, { useMemo, useState } from "react";
import CourseCard from "./CourseCard";


const CoursesListPage = ({
  title,
  courses,
  loading,
  error,
  emptyMessage = "No courses found.",
  searchTerm,
  onSearchTermChange,
  getCourseCardProps,
  filterCourses, 
}) => {
  const [expandedCourseIds, setExpandedCourseIds] = useState({});

  const filteredCourses = useMemo(() => {
    const list = Array.isArray(courses) ? courses : [];
    if (typeof filterCourses === "function") {
      return filterCourses(list, searchTerm);
    }

    const q = (searchTerm || "").trim().toLowerCase();
    if (!q) return list;

    return list.filter((c) => {
      const name = (c.courseName ?? c.name ?? "").toLowerCase();
      const desc = (c.courseDescription ?? c.description ?? "").toLowerCase();
      const matchesCourse = name.includes(q) || desc.includes(q);

      const lessons = Array.isArray(c.lessons) ? c.lessons : [];
      const matchesLesson = lessons.some((l) => {
        const ln = (l.lessonName ?? l.name ?? "").toLowerCase();
        const ld = (l.lessonDescription ?? l.description ?? "").toLowerCase();
        return ln.includes(q) || ld.includes(q);
      });

      return matchesCourse || matchesLesson;
    });
  }, [courses, searchTerm, filterCourses]);

  const toggleExpand = (courseId) => {
    setExpandedCourseIds((prev) => ({
      ...prev,
      [courseId]: !prev[courseId],
    }));
  };

  const hasNoCourses =
    !loading && !error && Array.isArray(filteredCourses) && filteredCourses.length === 0;

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <h1 className="h3 mb-0">{title}</h1>
          <div style={{ maxWidth: "280px", width: "100%" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => onSearchTermChange?.(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="alert alert-info" role="alert">
            Loading courses...
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-warning" role="alert">
            {error}
          </div>
        )}

        {hasNoCourses && <p className="text-muted">{emptyMessage}</p>}

        <div className="row g-3">
          {filteredCourses.map((course) => {
            const courseId = course.courseId ?? course.id;
            const expanded = !!expandedCourseIds[courseId];
            const extraProps =
              typeof getCourseCardProps === "function"
                ? getCourseCardProps(course, courseId)
                : {};

            return (
              <div className="col-12" key={courseId}>
                <CourseCard
                  course={course}
                  isExpanded={expanded}
                  onToggleExpand={() => toggleExpand(courseId)}
                  {...extraProps}
                />
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default CoursesListPage;
