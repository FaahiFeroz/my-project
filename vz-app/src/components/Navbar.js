// src/components/Navbar.js
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../imgs/logo1.png";
import "./Navbar.css";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/"); // send back to homepage
  };

  return (
    <div className="navbar">
      {/* Left side: logo + main links */}
      <div className="nav-left">
        <img src={logo} alt="Verizon" className="logo" />
        <Link to="/">Data Plans</Link>
        <Link to="/callplans">Call Plans</Link>
      </div>

      {/* Right side: auth / profile links */}
      <div className="nav-right">
        {!loading && !user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        {!loading && user && (
          <>
            <Link to="/profile">{user.name ? user.name.split(" ")[0] : "Profile"}</Link>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
