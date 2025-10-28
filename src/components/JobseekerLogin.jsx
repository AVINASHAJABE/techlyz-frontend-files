import "./styles/JobseekerLogin.css";
import React, { useState } from "react";
import student from './styles/student.jpg';
import { useNavigate,useLocation, Router } from "react-router-dom";
import icon from '../assets/profile-icon.svg';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;





const JobseekerLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    emailid: "",
    password: "",
    rememberMe: false
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Added loading statex


  const location = useLocation(); // NEW
  const from = location.state?.from || '/Jobseeker-dashboard'; 
  const redirectPath = new URLSearchParams(location.search).get("redirect") || "/";

  

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   setIsLoading(true); // Activate loading
    
  //   try {
  //     const response = await fetch('https//job-portal-backend-8eyj.onrender.com/login', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({
  //         emailid: formData.emailid.trim(), // Trim whitespace
  //         password: formData.password,
  //         rememberMe: formData.rememberMe 
  //       })
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || "Invalid email or password");
  //     }

  //     // Store token and user data (unchanged)
  //     localStorage.setItem('token', data.token);
  //     localStorage.setItem('user', JSON.stringify(data.user));
      
  //     navigate("/Jobseeker-dashboard");
      
  //   } catch (err) {
  //     setError(err.message);
  //     console.error("Login error:", err);
  //   } finally {
  //     setIsLoading(false); // Disable loading
  //   }
  // };
    const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      setIsLoading(true); // Activate loading
      
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            emailid: formData.emailid.trim(), // Trim whitespace
            password: formData.password,
            rememberMe: formData.rememberMe // Make sure this comes from your form state
          })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Invalid email or password");
        }

        // Store token and user data based on "Remember Me" selection
        if (formData.rememberMe) {
          // Persistent storage (remains after browser close)
          localStorage.setItem('jobseekertoken', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        } else {
          // Session storage (clears when browser closes)
          sessionStorage.setItem('jobseekertoken', data.token);
          sessionStorage.setItem('user', JSON.stringify(data.user));
        }
        
        navigate(from, { replace: true })
        
      } catch (err) {
        setError(err.message);
        console.error("Login error:", err);
      } finally {
        setIsLoading(false); // Disable loading
      }
    };



  return (
    <div className="Jobseeker">
      <div className="student-login-container">
        <div className="login-container-student">
          <div className="login-form">
            <h2 className="login-title">Login</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email ID</label>
                <input 
                  type="email" 
                  name="emailid"
                  value={formData.emailid}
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
                <p
                  className="forgot-password"
                  onClick={() => navigate("/forgot-password/student")}
                  style={{ cursor: "pointer", color: "#007bff" }}
                >
                  Forgot password?
                </p>

              </div>

              <div className="login-actions">    
                <button 
                  type="submit" 
                  className="login-button"
                  disabled={isLoading} // Disable when loading
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>
              </div>
            </form>
          </div>
          <div className="login-image"></div>
        </div>

        <div className="register-section-student">
          <div className="part1-regiterbanner">
            <h3>Not registered yet?</h3>
            <a href="" style={{ textDecoration: "none" }} onClick={(e) => {
              e.preventDefault();
              navigate("/Jobseeker-registration")
            }} >
              <button className="register-button">
                Register Now!
              </button>
            </a>
          </div>
          <div className="part2-regiterbanner"></div>
          <div className="part3-regiterbanner">
            <img src={icon} alt="" />
            <p>Job Seeker</p>
          </div>
          <div className="part4-regiterbanner">
            <ul style={{textAlign: "left"}}>
              <li>Register and get your first tech break!</li>
              <li>Get faster walk ins and campus updates</li>
              <li>Apply multiple Jobs</li>
              <li>Interview tips and career guidelines</li>
            </ul>
            <div className="adv-small"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default JobseekerLogin;