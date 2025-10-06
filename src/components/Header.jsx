import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header">
        {/*  */}
        <Link to="/" className="brand"> CourseFlow
        <img src="../../public/img/heroicons-outline_book-open.png" className="logo" />
        </Link>

        <div className="signinout">
          <NavLink to="/signup">
            <button className="btn btn--light">Sign up</button>
          </NavLink>
          <NavLink to="/signin">
            <button className="btn btn--dark">Sign In</button>
          </NavLink>
        </div>

      </div>
    </header>
  );
}

export default Header;
