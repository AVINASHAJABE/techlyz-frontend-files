import React from 'react';
import './staticstyles/ThankYouJobseeker.css'; // Import the CSS
import { useNavigate, useLocation } from 'react-router-dom';

const ThankYouEmployer = () => {
    const navigate = useNavigate();
    const { state } = useLocation(); // Optional: If you passed state (e.g., user's name)

    return (
        <div className="thank-you-container">
            {/* Optional: Success checkmark icon (you can use an SVG or emoji) */}
            <div className="checkmark">
                <svg viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
            </div>

            <h1>🎉 Thank You for registering with Techlyz.com!</h1>
            <p>Your hiring journey starts here </p>
            <p>Please <a onClick={() => navigate('/employer-login')} style={{color: 'orange',cursor:"pointer"}}>Log in</a> to complete your company profile and start posting job opportunities to connect with top tech talent</p>
            <p>Hire the best, faster!</p>
            {/* Optional: Button to return to homepage */}
            <button 
                className="home-button" 
                onClick={() => navigate('/')}
            >
                Return to Home
            </button>
        </div>
    );
};

export default ThankYouEmployer;