// src/components/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import myImage from "./assetss/companylogofinal.png"; // Fixed assets path
import "./styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="logo">
        <a onClick={() => navigate("/")}>
          <img src={myImage} alt="Logo" className="logoimage" />
        </a>
      </div>

      {/* Interview Tips Dropdown */}
      <div className="dropdown">
        <div className="dropdownflex">
          <button className="dropbtn">
            Interview Tips&nbsp;
            <svg width="15" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.82761 2.10547L10.6638 10.9417L19.5 2.10547" stroke="blue" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="dropdown-content">
          <a onClick={() => navigate("/resume-tips")}>Resume Tips</a>
          <a onClick={() => navigate("/group-discussion")}>Group Discussion</a>
          <a onClick={() => navigate("/aptitude")}>Aptitude</a>
        </div>
      </div>

      {/* Login & Registration Section */}
      <div className="log-reg">
        {/* Employer Dropdown */}
        <div className="flex-dropdown-login">
          <button className="reg-btn">
            Employer&nbsp;
            <svg width="15" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.82761 2.10547L10.6638 10.9417L19.5 2.10547" stroke="white" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="dropdown-content">
            <a onClick={() => navigate("/employer-login")}>Login</a>
            <a onClick={() => navigate("/employer-registration")}>Register</a>
          </div>
        </div>

        {/* Job Seeker Dropdown */}
        <div className="flex-dropdown-reg">
          <button className="login-btn">
            Job Seeker&nbsp;
            <svg width="15" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.82761 2.10547L10.6638 10.9417L19.5 2.10547" stroke="blue" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="dropdown-content">
            <a onClick={() => navigate("/jobseeker-login")}>Login</a> {/* Fixed missing login route */}
            <a onClick={() => navigate("/jobseeker-registration")}>Register</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
