import React from 'react';
import './styles/Footer.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate } from "react-router-dom";
import csr from '../assets/csrhatlogo.png'
import { useState, useEffect } from 'react';


const Footer = () => {
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState(null);
 

  function useIsMobile(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= breakpoint);

    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= breakpoint);
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [breakpoint]);

    return isMobile;
  }


  const isMobile = useIsMobile();
const toggleSection = (section) => {
  if (!isMobile) return; // prevent toggle on desktop
  setOpenSection(prev => (prev === section ? null : section));
};

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section - Text (Placeholder) */}
        <div className="footer-text">
          <p>Techlyz.com is India's emerging job portal built with a mission to empower tech graduates by providing equal access to job opportunities in the technology sector. We provide a dedicated space for Diploma, Bachelor, and Master’s degree holders in tech to find jobs that match their skills and aspirations.</p>
        </div>
        <div className="contactusss">
          <div className="followus_sm">
            Follow us / Connect with us at:
          </div>
        

          <div className="sm_icons">
            <a href="#" className="icon"><i className="fab fa-facebook"></i></a>
            <a href="#" className="icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="icon"><i className="fab fa-linkedin"></i></a>
            <a href="#" className="icon"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        {/* Right Section - Links */}
        <div className="footer-links">
          <div className="column">
            <h4 onClick={() => toggleSection("techlyz")}>Techlyz {isMobile && (openSection === "techlyz" ? "" : ">>")}</h4>
            <ul className={isMobile ? (openSection === "techlyz" ? "show-list" : "hide-list") : "always-show"}>
              <li><a onClick={() => navigate("/aboutus")}>About Us</a></li>
              <li><a style={{color:"orange"}} onClick={() => navigate("/adminpanel")}>Admin Panel</a></li>
              <li><a onClick={() => navigate("/contactusmain")}>Contact Us</a></li>
              <li><a onClick={() => navigate("/skilldevelopment")}>Skill Development</a></li>
              <li><a onClick={() => navigate("/joinusnow")}>Join us</a></li>
            </ul>
          </div>

          <div className="column">
            <h4 onClick={() => toggleSection("JobSeeker")}>JobSeeker {isMobile && (openSection === "JobSeeker" ? "" : ">>")}</h4>
            <ul className={isMobile ? (openSection === "JobSeeker" ? "show-list" : "hide-list") : "always-show"}>
              <li><a onClick={() => navigate("/jobseeker-login")}>Login</a></li>
              <li><a onClick={() => navigate("/alljobs")}>Jobs</a></li>
              <li><a onClick={() => navigate("/interviewtips")}>Interview tips</a></li>
              <li><a onClick={() => navigate("/careerguidancenav")}>Career Guidance</a></li>
              <li><a onClick={() => navigate("/tncjobseeker")}>Terms and Conditions</a></li>
             
            </ul>
          </div>

          <div className="column">
            <h4 onClick={() => toggleSection("Employer")}>Employer {isMobile && (openSection === "Employer" ? "" : ">>")}</h4>
            <ul className={isMobile ? (openSection === "Employer" ? "show-list" : "hide-list") : "always-show"}>
              <li><a onClick={() => navigate("/employer-login")} >Log in</a></li>
              <li><a onClick={()=>navigate("/postajob")}>Post a Job</a></li>
              <li><a onClick={()=>navigate("/resumesearch")}>Resume Search</a></li>
              <li><a onClick={()=>navigate("/walkin")} >Walk-IN / Campus</a></li>
              <li><a onClick={() => navigate("/tncemployer")}>Terms and Conditions</a></li>
            </ul>
          </div>

          <div className="column">
            <h4>Social Initiative</h4>
            
            <a href="https://csrhat.com/" target="_blank" rel="noopener noreferrer">
            
            <img className="csr" src={csr} alt="csrhat" />
            </a>
          </div>
        </div>

  
        <div className="contact_us">

          <div className="followus_sm">
            Follow us / Connect with us at:
          </div>

          <div className="sm_icons">
            <a href="#" className="icon"><i className="fab fa-facebook"></i></a>
            <a href="#" className="icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="icon"><i className="fab fa-linkedin"></i></a>
            <a href="#" className="icon"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
      
      <div className="footer-second-container">
        <ul>
          <li><a onClick={() => navigate("/faqtechlyz")}>FAQs</a></li>
          <span className="separator" style={{ color: "orange" }}>|</span>
          <li><a onClick={() => navigate("/privacypolicy")} >Fraud Alert</a></li>
          <span className="separator" style={{ color: "orange" }}>|</span>
          <li><a onClick={() => navigate("/termsofuse")}>Terms of Use</a></li>
          <span className="separator" style={{ color: "orange" }}>|</span>
          <li><a onClick={() => navigate("/fraudalert")}>Privacy Policy</a></li>
        </ul>
        <p>© 2025 Techlyz</p>
      </div>
    </footer>
  );
};

export default Footer;
