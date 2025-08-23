import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css'; // or './Navbar.css' if you renamed

function Navbar() {
  return (
    <div>
      <header className="nav">
        <div className="container inner">
          <Link className="brand" to="/">
            <span className="dot"></span> StayHealthy
          </Link>

          <nav aria-label="main">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/appointments">Appointments</Link></li>
              <li><Link to="/blog">Health Blog</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
            </ul>
          </nav>

          <div className="auth">
            <Link className="btn-outline btn" to="/signup">Sign Up</Link>
            <Link className="btn" to="/login">Login</Link>
          </div>
        </div>
      </header>

      {/* …rest of the section/hero/footer content if you kept it here … */}
    </div>
  );
}

export default Navbar;
