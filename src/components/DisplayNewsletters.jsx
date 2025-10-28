import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './styles/DisplayNewsletters.css'; // Reusing the same CSS
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL

const DisplayNewsletters = () => {
  const navigate = useNavigate();
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState({
    category: '',
    type: ''
  });

  const categories = [
    'Walk in',
    'Campus'
  ];

  

  useEffect(() => {
    const fetchNewsletters = async () => {
      try {
        // Build query parameters based on filters
        const params = new URLSearchParams();
        if (filter.category) params.append('category', filter.category);
        if (filter.type) params.append('type', filter.type);

        const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/newsletters?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setNewsletters(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsletters();
  }, [filter]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilter({
      category: '',
      type: ''
    });
  };

  if (loading) return <div className="loading">Loading Announcements...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="newsletter-display-container">
      <h2 className="form-title">Announce Walk In/ Campus</h2>
      
      {/* Newsletters List */}
      <div className="newsletters-list">
        {newsletters.length === 0 ? (
          <div className="no-results">No Announcements found</div>
        ) : (
          newsletters.map(newsletter => (
            <div key={newsletter._id} className={`newsletter-card ${newsletter.status === "hold" ? "on-hold" : ""}`} 
            style={{ cursor: newsletter.status === "hold" ? "not-allowed" : "pointer" }} onClick={()=>{
              navigate(`/newsletter/view/${newsletter._id}`)
            }}>
              <div className="newsletter-header">
                <h3 className="newsletter-title">{newsletter.title}</h3> 
                <div className="newsletter-meta">
                  
                  <span className="newsletter-category">
                    {newsletter.category}
                  </span>
                </div>
              </div>
              <p className="newsletter-description">{newsletter.description}</p>
              <div className="newsletter-footer">
              <h2>{newsletter.createdBy?.companyName || "Unknown Company"}</h2>
                <span className="newsletter-date">
                  {new Date(newsletter.startDate).toLocaleDateString()} - {new Date(newsletter.endDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DisplayNewsletters;