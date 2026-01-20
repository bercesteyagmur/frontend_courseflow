import React, { useMemo, useState } from "react";
import CourseCard from "./CourseCard";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useCourses from "../hooks/useCourses";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import { FiSearch, FiBook, FiAlertCircle } from "react-icons/fi";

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
  const axiosPrivate = useAxiosPrivate();
  const {auth} = useAuth();
  
  const { setCourses } = useCourses(searchTerm);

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

  const currentUserId = auth?.accessToken ? getUserIdFromToken(auth.accessToken) : null;

  const handleEnrollInCourse = async (courseId) =>{
    try {
      await axiosPrivate.put(`courses/enroll/${courseId}`)
      setCourses(prev =>
        prev.map(course =>
          (course.courseId ?? course.id) === courseId
            ? { ...course, enrolledStudents: [...(course.enrolledStudents || []), currentUserId] }
            : course
        )
      );
    }
    catch (err) {
      console.error("Failed to enroll in course", err);
    }
  }

  const hasNoCourses =
    !loading && !error && Array.isArray(filteredCourses) && filteredCourses.length === 0;

  return (
    <main className="py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="container">
        {/* Header Section */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
            <div>
              <h1 className="h2 mb-1 d-flex align-items-center gap-2">
                <FiBook style={{ color: '#0d6efd' }} />
                {title}
              </h1>
              {!loading && !error && (
                <p className="text-muted mb-0 small">
                  {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} available
                </p>
              )}
            </div>
            
            {/* Search Bar */}
            <div className="position-relative" style={{ maxWidth: "320px", width: "100%" }}>
              <FiSearch 
                style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: '#6c757d',
                  pointerEvents: 'none'
                }} 
              />
              <input
                type="text"
                className="form-control ps-5 shadow-sm"
                placeholder="Search courses and lessons..."
                value={searchTerm}
                onChange={(e) => onSearchTermChange?.(e.target.value)}
                style={{
                  borderRadius: '8px',
                  border: '1px solid #dee2e6'
                }}
              />
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mb-0">Loading courses...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center gap-2" role="alert">
            <FiAlertCircle size={20} />
            <div>{error}</div>
          </div>
        )}

        {/* Empty State */}
        {hasNoCourses && (
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">
              <FiBook size={48} className="text-muted mb-3" />
              <h5 className="text-muted mb-2">No Courses Found</h5>
              <p className="text-muted mb-0">{emptyMessage}</p>
              {searchTerm && (
                <button 
                  className="btn btn-outline-primary mt-3"
                  onClick={() => onSearchTermChange?.('')}
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
        )}

        {/* Courses Grid */}
        {!loading && !error && filteredCourses.length > 0 && (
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
                    onEnrollInCourse={() => handleEnrollInCourse(courseId)}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default CoursesListPage;