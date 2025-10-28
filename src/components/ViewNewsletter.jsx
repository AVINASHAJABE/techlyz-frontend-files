import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./styles/ApplyViewJobs.css";

const BACKEND_URL = import.meta.env.VITE_BACKENDDEV_URL;

const ViewNewsletter = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsletter, setNewsletter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState({
    interested: 0,
    notInterested: 0
  });
  console.log('Newsletter ID:', id);

  useEffect(() => {
    const fetchNewsletter = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/walkin/newsletters/${id}`);
        const data = await res.json();
        setNewsletter(data.data);
      } catch (err) {
        console.error('Failed to fetch walkin:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsletter();
  }, [id]);

  useEffect(() => {
    if (newsletter?.title) {
      document.title = `Walkin/Campus - ${newsletter.title}`;
    }
  }, [newsletter]);

  if (loading) return <div className="view-job-wrapper">Loading...</div>;
  if (!newsletter) return <div className="view-job-wrapper">Walkin/Campus not found</div>;

  const handleInterestChange = async (value) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/walkin/newsletters/${id}/respond`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ response: value }),
      });
  
      const data = await res.json();
      console.log('Response recorded:', data);
      // Optionally: update local state or show a message
    } catch (error) {
      console.error('Error submitting response:', error);
    }
  };
  

  return (
    <div className="view-job-wrapper">
      <div className="job-card1 jobbcaaard">
              <div className="dumdum">
                  <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
                  <div className="interest-section">
                      <p>Interested in attending this {newsletter.category}?</p>
                      <label>
                          <input
                              type="radio"
                              name="interest"
                              value="interested"
                              onChange={(e) => handleInterestChange(e.target.value)}
                          />
                          Interested
                      </label>
                      <label>
                          <input
                              type="radio"
                              name="interest"
                              value="not-interested"
                              onChange={(e) => handleInterestChange(e.target.value)}
                          />
                          Maybe
                      </label>
                  </div>
              </div>



        <div className="job-header">
        
          <h1 className='walkinheader'>{newsletter.category} Interview</h1>
       
            
            {/* <p><strong>Category:</strong> {newsletter.category}</p> */}
          
        </div>

        

        <div className="job-info">
          <p><strong>Description:</strong></p>
          <p>{newsletter.description}</p>

          <p><strong>Posted By:</strong></p>
          <p>{newsletter.createdBy?.companyName || 'Unknown'}</p>

          <p><strong>Location:</strong></p>
          <p>{newsletter.address}</p>

          <div className="skills-section">
            <p><strong>Schedule:</strong></p>
            <div className="skills-list">
              <span className="skill-badge">
                {newsletter.startDate ? new Date(newsletter.startDate).toLocaleDateString() : "N/A"}
              </span>
              <span className="skill-badge">
                {newsletter.endDate ? new Date(newsletter.endDate).toLocaleDateString() : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewNewsletter;
