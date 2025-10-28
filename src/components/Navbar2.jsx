import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./styles/Navbar2.css";
import myImage from "../assets/techlyzsize.png";
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const Navbar2 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [employerData, setEmployerData] = useState({});
    const [users, setUsers] = useState({});
  const [userId, setUserId] = useState(null);
  const [isEmployerLoggedIn, setIsEmployerLoggedIn] = useState(false);
  const [isJobseekerLoggedIn, setIsJobseekerLoggedIn] = useState(false);

  // Fetch Employer Profile
  useEffect(() => {
    const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
    if (!token) return;

    const fetchEmployer = async () => {
      try {
        const res = await fetch(`${BACKEND_LOCAL_URL}/api/employer/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch employer profile");

        const data = await res.json();
        setEmployerData(data);
        setUserId(data._id);
      } catch (error) {
        console.error("Error fetching employer profile:", error);
      }
    };

    fetchEmployer();
  }, [isEmployerLoggedIn]); // refetch if login state changes

  useEffect(() => {
      const fetchUserProfile = async () => {
        const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');
    
        try {
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/profile`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
    
          if (!response.ok) {
            throw new Error("Failed to fetch user profile");
          }
    
          const userData = await response.json();
          setUsers(userData); // If you're still using `setUsers`, store user in array form
          console.log("Logged in user:", userData);
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      };
    
      fetchUserProfile();
    }, [isJobseekerLoggedIn]);

  // Detect login status changes on route change
  useEffect(() => {
    const empToken = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
    const jsToken = localStorage.getItem("jobseekertoken") || sessionStorage.getItem("jobseekertoken");
    setIsEmployerLoggedIn(!!empToken);
    setIsJobseekerLoggedIn(!!jsToken);
  }, [location.pathname]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const signOut = (role) => {
    if (role === "jobseeker") {
      localStorage.removeItem("jobseekertoken");
      sessionStorage.removeItem("jobseekertoken");
      setIsJobseekerLoggedIn(false);
      navigate('/jobseeker-login')
      setUsers({})
    } else {
      localStorage.removeItem("employerToken");
      sessionStorage.removeItem("employerToken");
      setIsEmployerLoggedIn(false);
      setEmployerData({}); // clear data
      navigate("/employer-login");
    }
  };
  
 

// Inside component:
const sidebarRef = useRef();

useEffect(() => {
  const handleClickOutside = (event) => {
    if (isSidebarOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsSidebarOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [isSidebarOpen]);

  return (
    <div className="NAVBARR">
      <p className="Fraudalert">
        <span className="scrolling-text">
          Techlyz.com does not call to pay money for any job placements. Please be cautious of
          any unsolicited offers or requests for payment.{" "}
          <a className="know More" onClick={() => navigate("/privacypolicy")}>
            know more
          </a>
        </span>
      </p>

      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
          <img src={myImage} alt="Logo" className="logoimage" />
        </div>

        <div className="nav-buttons">
          <div className="nav-links">
            <a onClick={() => navigate("/alljobs")}>Jobs</a>
            <span className="separator">|</span>
            <a onClick={() => navigate("/interviewtips")}>Interview Tips</a>
            <span className="separator">|</span>
            <a onClick={() => navigate("/careerguidancenav")}>Career Guidance</a>
            <span className="separator">|</span>
            <a onClick={() => navigate("/walkindisplay")}>Walk-IN / Campus</a>
            <span className="separator">|</span>
            <a style={{ fontWeight: "bolder" }} onClick={() => navigate("/faq")}>
              TECHQs
            </a>
          </div>
        </div>


        <div className="buttongroupp">
          {/* Job Seeker Dropdown */}
          {/* <div className="dropdown">
              <button className="dropbtn">{users.firstname || "Job Seeker"}</button>
              <div className="dropdown-content">
                {!isJobseekerLoggedIn ? (
                  <>
                    <a onClick={() => navigate("/Jobseeker-login")}>Login</a>
                    <a onClick={() => navigate("/jobseeker-registration")}>Register</a>
                  </>
                ) : (
                  <>
                    <a onClick={() => navigate("/jobseeker-dashboard")}>Dashboard</a>
                    <a style={{ color: "maroon" }} onClick={() => signOut("jobseeker")}>
                      Sign Out
                    </a>
                  </>
                )}
              </div>
            </div> */}
          {!isEmployerLoggedIn && (
            <div className="dropdown">
              <button className="dropbtn">{users.firstname || "Job Seeker"}</button>
              <div className="dropdown-content">
                {!isJobseekerLoggedIn ? (
                  <>
                    <a onClick={() => navigate("/Jobseeker-login")}>Login</a>
                    <a onClick={() => navigate("/jobseeker-registration")}>Register</a>
                  </>
                ) : (
                  <>
                    <a onClick={() => navigate("/jobseeker-dashboard")}>Dashboard</a>
                    <a style={{ color: "maroon" }} onClick={() => signOut("jobseeker")}>
                      Sign Out
                    
                    </a>
                  </>
                )}
              </div>
            </div>
          )}
          {!isJobseekerLoggedIn && (
            <div className="dropdown">
              <button className="dropbtn2">{employerData.companyName || "Employer"}</button>
              <div className="dropdown-content">
                {!isEmployerLoggedIn ? (
                  <>
                    <a onClick={() => navigate("/employer-login")}>Login</a>
                    <a onClick={() => navigate("/employer-registration")}>Register</a>
                    <a onClick={() => navigate("/postajob")}>Post a job!</a>
                  </>
                ) : (
                  <>
                    <a onClick={() => navigate("/employer-dashboard")}>Dashboard</a>
                    <a onClick={() => navigate("/postajob")}>Post a job!</a>
                    <a style={{ color: "maroon" }} onClick={() => signOut("employer")}>
                      Sign Out
                    </a>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="hamburger" onClick={toggleSidebar}>
          &#9776;
        </div>

        <div className={`sidebar ${isSidebarOpen ? "open" : ""}` } ref={sidebarRef}>
          <button className="close-btn" onClick={toggleSidebar}>
            &times;
          </button>
          
          {/* Jobs */}
          <button className="dropbtn" onClick={() => {navigate("/alljobs"); toggleSidebar();}}>Jobs</button>

          {/* Walk-in / Campus */}
          <div className="dropdown">

            <button className="dropbtn" onClick={() => { navigate("/walkindisplay"); toggleSidebar(); }}>Walk-IN / Campus</button>
          </div>

          {/* Career Resources */}
          <div className="dropdown">
            <button className="dropbtn">Career Resources</button>
            <div className="dropdown-content">    
              <a onClick={() => {navigate("/interviewtips"); toggleSidebar();}}>Interview Tips</a>
              <a onClick={() => {navigate("/careerguidancenav"); toggleSidebar();}}>Career Guidance</a>
              <a style={{ fontWeight: "bolder" }} onClick={() => {navigate("/faq"); toggleSidebar();}}>
                TECHQs
              </a>
            </div>
          </div>

          {/* Mobile Jobseeker */}
          <div className="dropdown">
            <button className="dropbtn">{users.firstname || "Job Seeker"}</button>
            <div className="dropdown-content">
              {!isJobseekerLoggedIn ? (
                <>
                  <a onClick={() => {navigate("/Jobseeker-login"); toggleSidebar();}}>Login</a>
                  <a onClick={() => {navigate("/jobseeker-registration"); toggleSidebar();}}>Register</a>
                </>
              ) : (
                <>
                  <a onClick={() => {navigate("/jobseeker-dashboard"); toggleSidebar();}}>Dashboard</a>
                  <a style={{ color: "maroon" }} onClick={() => signOut("jobseeker")}>
                    Sign Out
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Mobile Employer */}
          <div className="dropdown">
            <button className="dropbtn">{employerData.companyName || "Employer"}</button>
            <div className="dropdown-content">
              {!isEmployerLoggedIn ? (
                <>
                  <a onClick={() => {navigate("/employer-login"); toggleSidebar();}}>Login</a>
                  <a onClick={() => {navigate("/employer-registration"); toggleSidebar();}}>Register</a>
                  <a onClick={() => {navigate("/postajob"); toggleSidebar();}}>Post a job!</a>
                </>
              ) : (
                <>
                  <a onClick={() => {navigate("/employer-dashboard"); toggleSidebar();}}>Dashboard</a>
                  <a onClick={() => {navigate("/postajob"); toggleSidebar();}}>Post a job!</a>
                  <a style={{ color: "maroon" }} onClick={() => signOut("employer")}>
                    Sign Out
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

    </div>
  );
};

export default Navbar2;
