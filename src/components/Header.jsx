import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar">
      <h1>Header</h1>
      <div>
        <Link to="/">Signup</Link>

        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
};

export default Header;
