import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckSquare, FaEnvelope, FaFileExcel } from "react-icons/fa";
import ContactModal from './ContactStudent'; // import modal
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
import './styles/ContactModal.css'; // import modal styling
import "./styles/ResumeResult.css";

const ResumeResult = () => {
  const [openFilter, setOpenFilter] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null); // modal state
  const navigate = useNavigate();
  const location = useLocation();
  const results = location.state?.results || [];
  const previousFilters = location.state?.filters || {};

  const handleSendMessage = async (message) => {
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/sendMessageToApplicant`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          toEmail: selectedApplicant.emailid,
          subject: `Regarding a Job Opportunity`,
          message: message
        })
      });
  
      const data = await response.json();
      if (response.ok) {
        alert("Message sent successfully!");
      } else {
        alert(`Failed to send: ${data.error}`);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("An error occurred while sending the message.");
    }
  };

  const toggleFilter = (index) => {
    setOpenFilter(openFilter === index ? null : index);
  };

  return (
    <div className="dundun">
      {/* Heading */}
      <div className="headingresume-search">
        <h2>Search Result: {results.length} profiles found</h2>
        <div className="search-keys-search">
          <strong>Search Keywords:</strong> <span>Backend connection required</span>
        </div>
        <div className="search-buttons-search">
          <button
            className="modify-search-btn-search"
            onClick={() => navigate("/resume-search-modify", { state: { filters: previousFilters } })}
          >
            Modify Search
          </button>
          <button className="new-search-btn-search" onClick={() => navigate("/resumesearch")}>New Search</button>
        </div>
      </div>
      <div className="search-result-container-search">
       

        {/* Results Section */}
        <div className="result-section-search">
          <h2>Resume Search Results</h2>

          {/* Bulk Action Buttons */}
          <div className="manipulationsearch">
            <button className="manipulation-btn-search">
              <FaCheckSquare className="icon-search" /> Select All
            </button>
            <button className="manipulation-btn-search">
              <FaEnvelope className="icon-search" /> Send Mail
            </button>
            <button className="manipulation-btn-search">
              <FaFileExcel className="icon-search" /> Download Excel
            </button>
          </div>

          {/* Resume Cards */}
          {results.length > 0 ? (
            results.map((user, index) => (
              <div key={user._id || index} className="resume-card-search">
                <h3>{user.firstname || "No Name"} {user.lastname}</h3>
                {/* <p><strong>Number:</strong> {applicant.number}</p> */}
                <p><strong>Qualification:</strong> {user.qualifcation  || "None"}</p>
                <p><strong>PassingYear:</strong> {user.passingYear}</p>
                <p><strong>Branch:</strong> {user.branch}</p>
                <p><strong>Skills:</strong> {user.skills.join(', ')}</p>
                <p><strong>Location:</strong> {user.location || "None"}</p>
         
                <div className="endingbar">
                  <span style={{ marginTop: "10px" }}>Applicant ID: {index + 1}</span>
                  <button
                    className="apply-btnn"
                    onClick={() => setSelectedApplicant(user)}
                  >
                    Send Mail
                  </button>
                </div>
            
              </div>
              
              
            ))
          ) : (
            <p>No profiles matched your filters.</p>
          )}
        </div>
      </div>
      {selectedApplicant && (
        <ContactModal
          applicant={selectedApplicant}
          onClose={() => setSelectedApplicant(null)}
          onSend={handleSendMessage}
        />
      )}
    </div>
  );
};

export default ResumeResult;
