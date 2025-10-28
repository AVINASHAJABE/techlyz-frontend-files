import React, { useState, useEffect } from 'react';
import './styles/Featuredjobs.css';
import image from './assetss/LOGO.png';
import icon1 from '../assets/location.svg';
import icon2 from '../assets/skills.svg';
import icon3 from '../assets/rupees.svg';
import icon4 from '../assets/target.svg';
import icon5 from '../assets/apply.svg';
import { useNavigate } from 'react-router-dom';
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
const BACKEND_URL = import.meta.env.VITE_BACKENDDEV_URL;

const RecentJobs = () => {
  const [jobListings, setJobListings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [users,setUsers] = useState([])
  const navigate = useNavigate();

  const handleApply = async (jobId) => {
    const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');
  
    if (!token) {
      navigate('/Jobseeker-login', { state: { from: `/applyjobs` } });
      return;
    }
  
    if (appliedJobs.includes(jobId)) {
      alert("You have already applied for this job.");
      return;
    }
  
    const jobseekerDetails = {
      name: users.firstname,
      emailid: users.emailid,
      number: users.number,
      // degree: users.degree,
      branch: users.branch,
      skills: users.skills,
      message: "I am interested in this role!"
    };
  
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobDetails/${jobId}/respond`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ jobseekerDetails }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        console.error('Server error:', data.message);
        return;
      }
  
      setAppliedJobs(prev => [...prev, jobId]);
      alert("Application submitted successfully!");
    } catch (error) {
      console.error('Failed to record response:', error);
      alert("An error occurred while applying.");
    }
  };

  const handleViewJob = (jobId) => {
    console.log("Viewing job with ID:", jobId);  // Optional: for debugging
    navigate(`/viewjob/${jobId}`);
    
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobDetails`);
        const jobs = await response.json();
        setJobListings(jobs.jobs);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');
      if (!token) return;
  
      try {
        const res = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/appliedJobs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
  
        if (!res.ok) throw new Error("Failed to fetch applied jobs");
  
        const data = await res.json(); // e.g., array of job IDs: ['jobid1', 'jobid2']
        setAppliedJobs(data); 
      } catch (error) {
        console.error("Error fetching applied jobs:", error);
      }
    };
  
    fetchAppliedJobs();
  }, []);

  useEffect(() => {
        const fetchUserProfile = async () => {
          const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');
      
          try {
            const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/profile`, {
              headers: {
                'Authorization': `Bearer ${token}`
              }
            });
      
            if (!response.ok) {
              throw new Error("Failed to fetch user profile");
            }
      
            const userData = await response.json();
            setUsers(userData); // If you're still using `setUsers`, store user in array form
            console.log("Logged in user:", userData);
          } catch (error) {
            console.error("Error fetching user profile:", error);
          }
        };
      
        fetchUserProfile();
      }, []);

  // Get unique categories for dropdown
  const categories = ["All", ...new Set(jobListings.map(job => job.jobcategory))];

  // Filter jobs based on selected category
  const filteredJobs = selectedCategory === "All"
    ? jobListings
    : jobListings.filter(job => job.jobcategory === selectedCategory);

  // Show only the first 6 filtered jobs
  const recentJobsToDisplay = filteredJobs.slice(0, 6);

  return (
    <section className="featured-jobs">
      <h3>Recent Jobs</h3>

      {/* Job Category Filter Dropdown */}
      {/* <div className="category-filter">
        <label htmlFor="category">Filter by Category: </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div> */}

      <div className="job-list">
        {recentJobsToDisplay.length > 0 ? (
          recentJobsToDisplay.map((job, index) => (
            <div key={index} className="job-cardn" style={{cursor:"pointer"}} onClick={()=>{handleViewJob(job._id)}}>
              <h4>{job.role}</h4>
              <img className="LOGO" src={job.postedBy?.photo
          ? `${BACKEND_LOCAL_URL}/${job.postedBy.photo.replace(/\\/g, "/")}`
          : "/default-avatar.png"} alt="" />

              <div className="logo-text">
                <img src={icon1} alt="Company" />
                <p>{job.location}</p>
              </div>

              <div className="logo-text">
                <img src={icon2} alt="Degree" />
                {Array.isArray(job.qualifications) && job.qualifications.length > 0 ? (
                    <p>
                      {job.qualifications[0].degree || "Not Specified"} -{" "}
                      {job.qualifications[0].specialization || "Not specified"}
                    </p>
                  ) : (
                    <p>Not Specified - Not specified</p>
                  )}
              </div>

              <div className="logo-text">
                <img src={icon3} alt="Salary" />
                <p>{job.salary || job.customsalary}</p>
              </div>

              <div className="logo-text">
                <img src={icon4} alt="Skills" />
                <p className='skills-text' >Required Skills: <strong className='skill-badge-text' >{job.technicalSkills?.map((skill, index) => (
                    <span key={index} className="skill-badge">{skill}</span>
                  ))}</strong></p>
              </div>

              

              <button className={`apply-btnn ${appliedJobs.includes(job._id) ? 'applied' : ''}`}
                    onClick={() => handleApply(job._id)}
                    disabled={job.status === 'hold' || appliedJobs.includes(job._id)}
                    style={{
                      opacity: job.status === 'hold' || appliedJobs.includes(job._id) ? 0.5 : 1
                    }}>
                <div className="logo-text">
                  <img style={{ marginBottom: "0px" }} src={icon5} alt="Apply" />
                  {appliedJobs.includes(job._id) ? 'Applied' : 'Apply'}
                </div>
              </button>
            </div>
          ))
        ) : (
          <p>No job postings available.</p>
        )}
      </div>

      {/* View All Jobs Button */}
      <div className="view-all-container">
        <button className="view-all-btn" onClick={() => navigate("/alljobs")}>
          View All Jobs
        </button>
      </div>
    </section>
  );
};

export default RecentJobs;
