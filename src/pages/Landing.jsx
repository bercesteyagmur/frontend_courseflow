import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "./Landing.css";
import useAuth from "../hooks/useAuth";

function Landing() {
  const { auth } = useAuth();
    const isTeacher = auth?.roles?.includes("ROLE_TEACHER");
    const isStudent = auth?.roles?.includes("ROLE_STUDENT");

  // SECTION 3: courses - dynamically managable
  let courses = [
    { id: 1, title: "Python for Beginners", lessons: "10 Lessons", author: "Kevin Mitnick",  img: "/img/pyt.png" },
    { id: 2, title: "History for Nerds",    lessons: "1526 Lessons", author: "A. Lindner",   img: "/img/history.png" },
    { id: 3, title: "Fashion Design for Chads", lessons: "82 Lessons", author: "J. W. Anderson", img: "/img/fash_des.png" },
    { id: 4, title: "UX Design Basics", lessons: "15 Lessons", author: "Don Norman", img: "../../public/img/uxdesign.jpg" }
  ];

// TO DO:  After the courses are created, each course card should be clickable
// and include a hover effect
  let courseCards = [];
  for (let i = 0; i < courses.length; i++) {
    courseCards.push(
      <div className="col-12 col-md-6 col-lg-4" key={courses[i].id}>
        <div className="card">
          <img
            src={courses[i].img}
            alt={courses[i].title}
            className="card-img"
            //TO DO: make images thumbnails
            style={{ height: 180, objectFit: "cover" }}
          />
          <div className="card-body text-center">
            <h5 className="card-title">{courses[i].title}</h5>
            <p className="card-text">{courses[i].lessons}</p>
            <p className="course-author">Created by {courses[i].author}</p>
          </div>
        </div>
      </div>
    );
  }

  // SECTION 4: reviews - dynamically managable
  let reviews = [
    { id: 1, name: "Sarah Chen", role: "Computer science student",
      quote: "CourseFlow transformed how I learn programming. The roadmap feature helped me see exactly what I needed to study next." },
    { id: 2, name: "Mark Rivera", role: "First-year CS student",
      quote: "Clear structure + progress tracking = less stress. I finally know what to focus on each week." }
  ];

  let reviewsCards = [];

  for (let i = 0; i < reviews.length; i++) {
    reviewsCards.push(
      <div className="col-12 col-md-6 col-lg-4" key={reviews[i].id}>
        <div className=" card text-center simple-review">
          <div className="stars-wrap">
            <img src="/img/stars.png" alt="stars" className="stars-img" />
          </div>
          <blockquote className="quote">“{reviews[i].quote}”</blockquote>
          <div className="review-name">{reviews[i].name}</div>
          <div className="review-role">{reviews[i].role}</div>
        </div>
      </div>
    );
  }

const scrollRef = useRef(null);


  const handleScroll = (e) => {
    const dir = e.currentTarget.dataset.scroll;
   const box =scrollRef.current;
   const cardWidth = 320 +16;
    box.scrollBy({
    left: dir == "back" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };


  return (
    <>
      {/* SECTION 1 */}
      <section className="section1 py-5 position-relative text-center">
        <div className="container">
          <img src="/img/Calculator.png" alt="calc" className="calc" />
          <span className="available">Now Available for Universities</span>
          <h1 className="title mt-4">Learn Smarter with CourseFlow</h1>
          <p className="desc">
            Proin sit amet libero efficitur, euismod sapien quis, maximus tellus.
            Aenean commodo lacinia porta. Nunc nec lobortis leo.
          </p>
          <img src="/img/Chalkboard.png" alt="chalk" className="chalk" />
          <img src="/img/Book.png" alt="book" className="book" />
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="section2 py-5 text-center">
        <div className="container">
          <h2 className="title mb-4">Explore key features</h2>

          <div className="row g-4 justify-content-center">
            {/* Card 1 */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body d-flex flex-column align-items-center">
                  <img src="/img/map.png" alt="map" className="mb-2" />
                  <h3 className="h5">Personal RoadMap</h3>
                  <p>Create your own roadmap</p>
                  <button className="btn btn-outline-primary">Create RoadMap</button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body d-flex flex-column align-items-center">
                  <img src="/img/green_book.png" alt="book" className="mb-2" />
                    {isTeacher ? (
                    <>
                        <h3 className="h5">Lessons</h3>
                        <p>Create, edit or delete your lessons</p>
                    </>
                    ) : (
                    <>
                        <h3 className="h5">Course delivery</h3>
                        <p>Browse and explore courses</p>
                    </>
                    )}
                    {isTeacher ? (
                        <Link to="/teacher/lessons/new" className="btn btn-outline-primary">
                            Create lessons
                        </Link>
                    ) : (
                        <Link to="/student/courses" className="btn btn-outline-primary">
                            Explore Courses
                        </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body d-flex flex-column align-items-center">
                  <img src="/img/medal.png" alt="medal" className="mb-2" />
                    {isTeacher ? (
                        <>
                            <h3 className="h5">Courses</h3>
                            <p>Create, edit or delete your courses</p>
                        </>
                    ) : (
                        <>
                            <h3 className="h5">Leaderboards</h3>
                            <p>Engage learners with competitive elements and achievement tracking</p>
                        </>
                    )}
                    {isTeacher ? (
                       <Link to="/teacher/course/new" className="btn btn-outline-primary">Create courses</Link>
                    ) : (
                       <Link to="/leaderboard" className="btn btn-outline-primary">View Rankings</Link>
                    )}
                </div>
              </div>
            </div>

            {/* Card 4 – visible only for students */}
            {isStudent && (
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card h-100">
                        <div className="card-body d-flex flex-column align-items-center">
                            <img src="/img/Book.png" alt="my courses" className="mb-2" />
                            <h3 className="h5">My courses</h3>
                            <p>See all courses you’re enrolled in and continue learning.</p>
                            <Link to="/student/my-courses" className="btn btn-outline-primary">
                                My courses
                            </Link>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="section3 py-5 bg-light">
        <div className="container-fluid position-relative">
          <h2 className="title h4 mb-4 text-start">Explore our courses</h2>
          
   
   <button data-scroll="back" className="scroll-btn left" onClick={handleScroll} >
          ←
    </button>
    
    <button data-scroll="forward" className="scroll-btn right" onClick={handleScroll} >
          →
    </button>

    <div className="scroll-row" ref={scrollRef}>
    {courseCards}
      </div>

        </div>
      </section>

      {/* SECTION 4 */}
      <section className="section4 py-5">
        <div className="container">
          <h2 className="title h4 mb-4 text-start">What other users say</h2>
          <div className="row g-3 justify-content-center">{reviewsCards}</div>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="section5 text-center py-5" style={{ background: 'url("/img/ellipse.png") no-repeat center top' }}>
        <div className="container">
          <h2 className="title h3">Ready to Start Your Learning Journey?</h2>
          <p className="desc">
            Join CourseFlow today and discover a new way to learn and teach
          </p>
          <Link to="/signup" className="btn btn-primary"
          style={{
                    background: '#fff',
                    color: '#000',
                    border: '1px solid #000',
                    fontWeight: 500,
                  }}
                  >Sign up for free
                  </Link>
        </div>
      </section>
    </>
  );
}

export default Landing;