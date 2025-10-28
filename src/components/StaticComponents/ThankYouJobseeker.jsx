import React from 'react';
import './staticstyles/ThankYouJobseeker.css'; // Import the CSS
import { useNavigate, useLocation } from 'react-router-dom';

const ThankYouJobseeker = () => {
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
            <p>Your journey to a great tech career starts here. </p>
            <p>Please <a onClick={() => navigate('/jobseeker-login')} style={{color: 'orange', cursor:"pointer"}}>Log in</a> to complete your profile and start applying for jobs.</p>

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

export default ThankYouJobseeker;