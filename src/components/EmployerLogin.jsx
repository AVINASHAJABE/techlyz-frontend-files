import React, { useState } from "react";
import "./styles/EmployerLogin.css";
import instagram from './styles/Instagram.png';
import whatsapp from './styles/whatsapp.png';
import { useNavigate } from "react-router-dom";
import icon from '../assets/profile-icon.svg';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;


const EmployerLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    emailId: "",
    password: "",
    rememberMe: false
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailId: formData.emailId.trim(), // Trim whitespace
          password: formData.password,
          rememberMe: formData.rememberMe // Make sure this comes from your form state
        })
      });

      const data = await response.json();
      console.log(data)

      if (!response.ok) {
        throw new Error(data.error || "Invalid email or password");
      }

      
      if (formData.rememberMe) {
        // Persistent storage (remains after browser close)
        localStorage.setItem('employerToken', data.token);
        console.log("EMPLOYER OBJECT:", data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        // Session storage (clears when browser closes)
        sessionStorage.setItem('employerToken', data.token);
        console.log("EMPLOYER OBJECT:", data.user);
        sessionStorage.setItem('user', JSON.stringify(data.user));
      }
      navigate("/employer-dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="employerlogin">
      <div className="student-login-container">
        <div className="login-container">
          <div className="login-form">
            <h2 className="login-title">Login</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email ID</label>
                <input 
                  type="email" 
                  name="emailId"
                  value={formData.emailId}
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      paddingRight: '30px'  // space for the icon
                    }}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer',
                      fontSize: '16px',
                      userSelect: 'none',
                      color: '#888',
                      marginTop:"2px"
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </span>
                </div>
              </div>

              <div className="login-options">
                <div className="remember-me">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <label htmlFor="rememberMe">Remember me</label>
                </div>
                <p className="forgot-password"
                  onClick={() => navigate("/forgot-password/employer")}
                  style={{ cursor: "pointer", color: "#007bff" }}>Forgot password?</p>
              </div>

              <div className="login-actions">
                
                <button 
                  type="submit" 
                  className="login-button"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>
              </div>
            </form>
          </div>
          <div className="login-image-employer"></div>
        </div>

        <div className="register-section" style={{flex:"1.5"}}>
          <div className="part1-regiterbanner">
            <h3>Not registered yet?</h3>
            <a href="" style={{ textDecoration: "none" }} onClick={(e) => {
              e.preventDefault();
              navigate("/employer-registration")
            }}>
              <button className="register-button">
                Register Now!
              </button>
            </a>
          </div>
          <div className="part2-regiterbanner"></div>
          <div className="part3-regiterbanner">
            <img src={icon} alt="" />
            <p>Employer</p>
          </div>
          <div className="part4-regiterbanner">
            <ul style={{textAlign: "left"}}>
              <li>Register and connect with job-ready tech talent</li>
              <li>Post unlimited jobs effortlessly—internships to full-time</li>
              <li>Hire freshers and experienced candidates across India</li>
              <li>Contribute in the mission to give lakhs of tech graduates their first break</li>
            </ul>
            <div className="adv-small"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerLogin;