import React from 'react';
import './staticstyles/ThankYouJobseeker.css'; // Assuming the CSS file is named this way
import { useNavigate } from 'react-router-dom';

const JobPosted = () => {
  const navigate = useNavigate();

  return (
    <div className="thank-you-container">
      <div className="checkmark">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <path d="M26,0C11.664,0,0,11.664,0,26s11.664,26,26,26s26-11.664,26-26S40.336,0,26,0z M20.707,39.293l-11-11
            c-0.391-0.391-0.391-1.023,0-1.414s1.023-0.391,1.414,0L21,36.586l20.879-20.879c0.391-0.391,1.023-0.391,1.414,0
            s0.391,1.023,0,1.414l-22,22C21.73,39.683,21.098,39.683,20.707,39.293z"/>
        </svg>
      </div>
      <h1>Job Has Been Posted!</h1>
      <p>Your job listing has been successfully submitted and is now live.</p>
      <button className="home-button" onClick={() => navigate('/employer-dashboard')}>
        Return to Dashboard
      </button>
    </div>
  );
};

export default JobPosted;
