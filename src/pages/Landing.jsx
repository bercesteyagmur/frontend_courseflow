import React from "react";
import { Link } from "react-router-dom";
import './Landing.css';

//images should be convert to thumbnail, but for now not necessary
function Landing() {
  const courses = [
    {id: 1, title: "Python for Beginners", lessons: "10 Lessons", author: "Kevin Mitnick", img: "../../public/img/pyt.png" },
    {id: 2, title: "History for Nerds",    lessons: "1526 Lessons", author: "A. Lindner",     img: "../../public/img/history.png" },
    {id: 3, title: "Fashion Design for Chads", lessons: "82 Lessons", author: "J. W. Anderson", img: "../../public/img/fash_des.png" }
  ];

let courseItems = [];

for (let i = 0; i < courses.length; i++) {
  courseItems.push(
    <div className="course-card" 
    key={courses[i].id}>
      <img src={courses[i].img} className="course-img" />
      <h3>{courses[i].title}</h3>
      <p>{courses[i].lessons}</p>
      <span>Created by {courses[i].author}</span>
    </div>
  );
}

const reviews = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Computer science student",
    quote:
      "CourseFlow transformed how I learn programming. The roadmap feature helped me see exactly what I needed to study next."
  },
  {
    id: 2,
    name: "Mark Rivera",
    role: "First-year CS student",
    quote:
      "Clear structure + progress tracking = less stress. I finally know what to focus on each week."
  }
];

let reviewsCards = [];

for (let i = 0; i < reviews.length; i++) {
  reviewsCards.push(
    <div className="review-card" key={reviews[i].id}>
           <img src="../../public/img/stars.png" className="stars"/>
      <div className="t-quote">“{reviews[i].quote}”</div>
      <div className="r-user">
          <div className="r-name">{reviews[i].name}</div>
      </div>
    </div>
  );
}
  return (
<> {/* 
must use <>...</> to wrap multiple <section> elements
!! React rule:
a component’s return must always output a single root element. This means that if you have multiple sibling elements, you must wrap them in either a <div> or a Fragment (<>...</>).
*/}

{/* SECTION 1 */}
    <section className="first-section">
      <img src="../../public/img/Calculator.png" alt="calc" className="calc-left-up" />
      <span className="available">Now Available for Universities</span>
      <h1 className="title"> Learn Smarter with CourseFlow</h1>
      <p className="desc">
            Proin sit amet libero efficitur, euismod sapien quis, maximus tellus.
            Aenean commodo lacinia porta. Nunc nec lobortis leo.
      </p>
      
      <img src="../../public/img/Chalkboard.png" alt="chalk" className="chalk-right-up" />
      <img src="../../public/img/Book.png" alt="book" className="book-corner" />
    </section>
 
 {/* SECTION 2 */}
  <section className="second">
  <h2 className="second-title">Explore key features</h2>
 
  <div className="cards">

    {/* Card 1 */}
    <div className="card">
    <img src="../../public/img/map.png" alt="map" className="card-img" />
    <h3>Personal RoadMap</h3>
    <p>Create your own roadmap, etc etc</p>
    <button className="card-btn">Create RoadMap</button>
    </div>

    {/* Card 2*/}
    <div className="card">
    <img src="../../public/img/green_book.png" alt="book" className="card-img"/>
    <h3>Course delivery</h3>
    <p>Browse and explore courses</p>
    <button className="card-btn">Explore Courses</button>
    </div>

    {/* Card 3 */}
    <div className="card">
    <img src="../../public/img/medal.png" alt="medal" className="card-img"/>
    <h3>Leaderboards</h3>
    <p>Engage learners with competitive elements and achievement tracking</p>
    <button className="card-btn">View Rankings</button>
    </div>

  </div>
</section>

 {/* SECTION 3 NO THUMBNAIL */}
 <section className="third">
  <div className="course-cards-container">
  <h2 className="third-title">Explore our courses</h2>
  <div className="cards-wrapper">
  {courseItems}
  </div>
  </div>
</section>


 {/* SECTION 4 */}
 <section className="reviews">
 <h2 className="fourth-title">What other user say</h2>
      <div className="reviews-list">
        {reviewsCards}
        </div>
    </section>

{/* SECTION 5 */}

<section className="fifth-section">
  <h2 className="fifth-title">Ready to Start Your Learning Journey?</h2>
  <p className="fifth-p"> Join CourseFlow today and discover a new way to learn and teach  </p>
  <button className="fifth-btn">Sign up for free </button>
</section>

</>

  );
}

export default Landing;
