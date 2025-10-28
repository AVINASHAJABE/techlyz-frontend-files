import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './styles/ApplyViewJobs.css'; // Keep your CSS
import icon5 from '../assets/apply.svg';
import imgSrc from "../assets/techlyzsize.png"
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const ViewJobs = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [users,setUsers] = useState([]);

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
    const fetchJob = async () => {
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobDetails/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);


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

  return (
    <div className="view-job-wrapper">
      {error ? (
        <p style={{ color: 'red' }}>Error: {error}</p>
      ) : loading ? (
        <p>Loading...</p>
      ) : job ? (

            <div className="jobbcaaard">
              <div className="headingcard">
                <p style={{color:"rgb(66, 114, 232)", margin:"0px"}} >{job.role}</p>
                {/* <p class="resultheaderjobs" style="color: rgb(66, 114, 232); margin: 0px;">{job.role}</p> */}
                

                <div className="buttonsapplyview">
                  <button
                    className={`apply-btnn ${appliedJobs.includes(job._id) ? 'applied' : ''}`}
                    onClick={() => handleApply(job._id)}
                    disabled={job.status === 'hold' || appliedJobs.includes(job._id)}
                    style={{
                      opacity: job.status === 'hold' || appliedJobs.includes(job._id) ? 0.5 : 1
                    }}
                  >
                    <div className="logo-textt">
                      <img src={icon5} alt="Apply" />
                      {appliedJobs.includes(job._id) ? 'Applied' : 'Apply'}
                    </div>
                  </button>
                </div>
              </div>

              <div className="job-card1">
                <div className="job-info">
                  <p><strong>Job Location:</strong> {job.location}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p><strong>Experience:</strong> {job.experience}</p>
                  <p><strong>Openings:</strong> {job.openings || 'Not specified'}</p>

                  <p><strong>Job Description:</strong><div dangerouslySetInnerHTML={{ __html: job.responsibilities }} /></p>
                  <p><strong>Company Details:</strong><div dangerouslySetInnerHTML={{ __html: job.companyDetails }} /> </p>

                  {/* <p><strong>Degree Required:</strong> {job.qualifications[0].degree || 'Not specified'}</p> */}
                  <p><strong>Qualification:</strong>{Array.isArray(job.qualifications) && job.qualifications.length > 0 ? (
                    <p>
                      {job.qualifications[0].degree || "Not Specified"} -{" "}
                      {job.qualifications.map(q => q.specialization).join(", ") || "Not specified"}
                    </p>
                  ) : (
                    <p>Not Specified - Not specified</p>
                  )}</p>
                  {job.qualifications?.aggregateMarks && (
                    <p><strong>Minimum Marks:</strong> {job.qualifications.aggregateMarks}%</p>
                  )}

                  <div className="skills-section">
                    <strong>Skills Required:</strong>
                    <div className="skills-list">
                      {job.technicalSkills?.map((skill, index) => (
                        <span key={index} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>


              </div>
              <div className="endingbar" style={{ marginTop: "10px" }}>

                <img className="LOGO" src="" alt="Company Logo" />
                <p><strong>Posted By: </strong> {job.companyName}</p>
                <p><strong>Posted On:</strong> {new Date(job.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
              </div>
            </div>

            
        
       
      ) : null}

        <div className="card2Job">
          <img className="image-container" src={imgSrc} alt="Description" />
        </div>
    </div>
  );
};

export default ViewJobs;
