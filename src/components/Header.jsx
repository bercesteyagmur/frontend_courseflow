import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <nav
        className="navbar navbar-expand-lg navbar-light custom-navbar border-bottom"
        style={{ padding: '1.2rem' }}
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand brand d-flex align-items-center"
            to="/"
            style={{ gap: '0.5rem' }}
          >
            <img
              src="/img/heroicons-outline_book-open.png"
              alt="CourseFlow logo"
              className="brand-logo"
              style={{ width: 45 }}
            />
            <span className="brand-text" style={{fontWeight: 500, color: '#4b0a65' }}>
              CourseFlow
            </span>
          </Link>

          {/*Hamburger menu */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links - buttons*/}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 nav-links">
              <li className="nav-item auth-buttons"
                style={{ display: 'flex', gap: '2rem' }}
              >

                <NavLink
                  to="/signup"
                  className="btn signup-btn"
                  style={{
                    background: '#fff',
                    color: '#000',
                    border: '1px solid #000',
                    fontWeight: 500,
                  }}
                >
                  Sign up
                </NavLink>
                
                <NavLink
                  to="/signin"
                  className="btn signin-btn"
                  style={{
                    background: '#000',
                    color: '#fff',
                    border: '1px solid #000',
                    fontWeight: 500,
                  }}
                >
                  Sign in
                </NavLink>

              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
