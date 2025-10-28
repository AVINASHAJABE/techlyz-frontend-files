import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './styles/ApplyViewJobs.css'; // Reusing same CSS

const ApplyJob = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const jobRole = location.state?.role || "Job Role"; // Fetching job role from navigation state

  
  
  return (
    <div className="view-job-wrapper">
      <div className="jobbcaaard">
        <div className="headingcard">
          <h4 style={{ color: "#4272E8" }}>Application Submitted</h4>
        </div>

        <div className="job-card1">
          <div className="job-info">
            <p><strong>Success!</strong> You have successfully applied to <strong>{jobRole}</strong>.</p>
            <p style={{ marginTop: '20px', color: "#555" }}>
              Thank you for applying! Our team will review your application shortly. 
              If your profile matches the requirements, you will hear from us soon.
            </p>
            <p style={{ marginTop: '10px', color: "#777" }}>
              Meanwhile, keep exploring more opportunities on our platform!
            </p>
          </div>
        </div>

        <div className="endingbar" style={{ marginTop: "10px" }}>
          <p><strong>Need Help?</strong> Contact our support team at techlyz@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default ApplyJob;
