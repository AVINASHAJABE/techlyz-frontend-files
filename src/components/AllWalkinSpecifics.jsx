import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
import icon1 from '../assets/location.svg';
import icon2 from '../assets/skills.svg';
import icon3 from '../assets/rupees.svg';
import icon4 from '../assets/target.svg';
import icon5 from '../assets/apply.svg';
import icon6 from '../assets/experience.png';
import icon7 from '../assets/buildingg.png'
import icon from '../assets/searchicon.svg'

const AllWalkinSpecific = () => {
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

    const handleRepostWalkin = async (walkinId) => {
      const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      if (!token) return;
    
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/${walkinId}/repost`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });
    
        const data = await response.json();
        if (response.ok) {
          alert("Walkin reposted successfully!");
          // Optionally, reload jobs or navigate
        } else {
          alert("Failed to repost Walkin: " + data.message);
        }
      } catch (error) {
        console.error("Error reposting Walkin:", error);
        alert("Error reposting Walkin.");
      }
    };
  
    
   const handleUpdateStatusWalkin = async (walkinId, newStatus) => {
        try {
          const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/${walkinId}/status`, {
            method: 'PATCH',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ status: newStatus }),
          });
      
          const updatedwalkin = await response.json();
      
          if (!response.ok) {
            console.error('Failed to update status:', updatedwalkin.message);
            return;
          }

          setNewsletters(prev =>
            prev.map(n => n._id === walkinId ? { ...n, status: newStatus } : n)
          );

          
      
          console.log('Status updated successfully:', updatedwalkin);
          // ✅ Optionally: update jobListings in state here to show updated status
        } catch (err) {
          console.error('Error updating walkin status:', err);
        }
      };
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
  
    if (loading) return <div className="loading">Loading newsletters...</div>;
    if (error) return <div className="error">Error: {error}</div>;
  
    return (
      <div className="newsletter-display-container">
        {/* Newsletters List */}
        <div className="newsletters-list">
          {newsletters.length === 0 ? (
            <div className="no-results">No newsletters found</div>
          ) : (
            newsletters.map(newsletter => (
              <div key={newsletter._id} className={`newsletter-card`} // Send newsletter ID, not createdBy ID
              style={{ cursor: newsletter.status === "hold" ? "not-allowed" : "" }}>
                    
                <div className="newsletter-header">
                  <h3 className="newsletter-title">{newsletter.title}</h3> 
                        <div className="newsletter-meta">
                            <span
                                onClick={() => {
                                    if (newsletter.status !== "hold") {
                                        const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
                                        if (token) {
                                            navigate(`/newsletter/view/${newsletter._id}`);
                                        } else {
                                            navigate(`/login?redirect=/newsletter/view/${newsletter._id}`);
                                        }

                                    }
                                }}
                                style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline', display: "flex" }}
                            >
                                View
                            </span>
                            <div>
                                {/* <select
                                    value={newsletter.status || ""}
                                    onChange={(e) => {
                                        const selectedAction = e.target.value;
                                        if (selectedAction === "edit") {
                                            navigate(`/editwalkin/${newsletter._id}`);
                                        } else {
                                            handleUpdateStatusWalkin(newsletter._id, selectedAction);
                                        }
                                    }}
                                    style={{padding:"5px"}}
                                >
                                    <option value="active">Active</option>
                                    <option value="hold">Closed</option>
                                    <option value="edit">Edit</option>
                                </select> */}
                      <select
                        value={newsletter.status || ""}
                        onChange={(e) => {
                          const selectedAction = e.target.value;
                          if (selectedAction === "edit") {
                            navigate(`/editwalkin/${newsletter._id}`);
                          } else if (selectedAction === "repost") {
                            handleRepostWalkin(newsletter._id);
                          } else {
                            handleUpdateStatusWalkin(newsletter._id, selectedAction);
                          }
                        }}
                      >
                        <option value="active">Active</option>
                        <option value="hold">Closed</option>
                        <option value="edit">Edit</option>
                        <option value="repost">Repost</option>
                      </select>
                            </div>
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

export default AllWalkinSpecific;
