import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ContactModal from './ContactStudent'; // import modal
import './styles/ContactModal.css'; // import modal styling
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
import icon from '../assets/searchicon.svg'

const StudentApplicantsList = () => {
  const { jobId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(null); // modal state

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/applicants`);
        const data = await response.json();
        setApplicants(data.applicants);
        setTotal(data.totalApplicants);
      } catch (err) {
        console.error('Error fetching applicants:', err);
      } finally {
        setLoading(false);
      }
    };
  
    fetchApplicants();
  }, [jobId]);

  const handleSendMessage = async (message) => {
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/sendMessageToApplicant`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          toEmail: selectedApplicant.emailid,
          subject: `Regarding your application for Job`,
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
  

  return (
    <div className="joblistings-container-joblisting">
      <div className="resultsicon">
        <img src={icon} alt="" />
        <p className="resultheaderjobs" style={{ textAlign: "left" }}>
          Showing {applicants.length} of {total} jobs
        </p>
      </div>
      {loading ? (
        <div className="loading-joblisting">Loading...</div>
      ) : applicants.length === 0 ? (
        <div className="nojobs-joblisting">No applicants yet.</div>
      ) : (
        <div className="jobcards-container-joblisting">
          {applicants.map((applicant, index) => (
            <div key={index} className="jobcard-joblisting">
              <div className="headingcard">
                <h2 className="resultheaderjobs" style={{color:"rgb(66, 114, 232)", paddingTop:"10px", fontWeight:"600"}}>{applicant.firstname}</h2>
                <div className="resultsicon">
                  {/* <span>{applicant.emailid}</span> */}
                </div>
              </div>

              <div className="jobdeets" style={{padding:"10px"}}>
                {/* <p><strong>Number:</strong> {applicant.number}</p> */}
                <p><strong>Qualification:</strong> {applicant.qualifcation  || "None"}</p>
                <p><strong>PassingYear:</strong> {applicant.passingYear}</p>
                <p><strong>Branch:</strong> {applicant.branch}</p>
                <p><strong>Skills:</strong> {applicant.skills.join(', ')}</p>
                <p><strong>Location:</strong> {applicant.location || "None"}</p>
              </div>
              <div className="endingbar">
                <span style={{marginTop:"10px"}}>Applicant ID: {index + 1}</span>
                <button
                  className="apply-btnn"
                  onClick={() => setSelectedApplicant(applicant)}
                >
                  Send Mail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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

export default StudentApplicantsList;
