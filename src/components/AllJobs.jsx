import React, { useState, useEffect } from 'react';
import image from './assetss/LOGO.png';
import icon1 from '../assets/location.svg';
import icon2 from '../assets/skills.svg';
import icon3 from '../assets/rupees.svg';
import icon4 from '../assets/target.svg';
import icon5 from '../assets/apply.svg';
import icon6 from '../assets/experience.png';
import icon7 from '../assets/buildingg.png'
import icon from '../assets/searchicon.svg'
import './styles/AllJobs.css'; // Make sure your CSS files are correct
import JobSearchBar from './JobSearchBar'; // Import the search bar component
import { useNavigate,useLocation } from 'react-router-dom';


const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const AllJobs = () => {
  const navigate = useNavigate();
  const [jobListings, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredJobListings, setFilteredJobListings] = useState([]);
  const [jobcount,setJobCount] = useState([])
  const [users,setUsers] = useState([])
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [appliedJobs, setAppliedJobs] = useState([]);
  

  const locationHook = useLocation();
  const queryParams = new URLSearchParams(locationHook.search);

const initialBranch = queryParams.get('branch') || '';
const initialQualification = queryParams.get('qualification') || '';
const initialLocation = queryParams.get('location') || '';
const initialExperience = queryParams.get('experience') || '';

const [branch, setBranch] = useState(initialBranch);
  const [qualification, setQualification] = useState(initialQualification);
  const [location, setLocation] = useState(initialLocation);
  const [experience, setExperience] = useState(initialExperience);



useEffect(() => {
  const fetchJobs = async () => {
    try {
      let url = `${BACKEND_LOCAL_URL}/api/jobs/jobDetails?page=${currentPage}&limit=10`;

      if (branch) url += `&branch=${encodeURIComponent(branch)}`;
      if (qualification) url += `&qualification=${encodeURIComponent(qualification)}`;
      if (location) url += `&location=${encodeURIComponent(location)}`;
      if (experience) url += `&experience=${encodeURIComponent(experience)}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch jobs');

      const data = await response.json();
      setJobs(data.jobs);
      setJobCount(data.totalJobs);
      setFilteredJobListings(data.jobs);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchJobs();
}, [currentPage, branch, qualification, location, experience]); // include filters here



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

  if (loading) return <div className="loading-joblisting">Loading jobs...</div>;
  if (error) return <div className="error-joblisting">Error: {error}</div>;

  const handleViewJob = (jobId) => {
    console.log("Viewing job with ID:", jobId);  // Optional: for debugging
    navigate(`/viewjob/${jobId}`);
    
  };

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
  
  

  const handleSearch = ({ branch, qualification, location, experience }) => {
    setBranch(branch);
    setQualification(qualification);
    setLocation(location);
    setExperience(experience);
    setCurrentPage(1); // Reset to first page on search
    
    const queryParams = new URLSearchParams();
    if (branch) queryParams.append("branch", branch);
    if (qualification) queryParams.append("qualification", qualification);
    if (location) queryParams.append("location", location);
    if (experience) queryParams.append("experience", experience);
  };
  
  
  return (
    
    <div className="joblistings-container-joblisting">
      {/* JobSearchBar component for search */}
      <JobSearchBar onSearch={handleSearch} />
      <div className="jobcards-container-joblisting">
        <div className="resultsicon">
          <img src={icon} alt="" />
          <p className="resultheaderjobs" style={{ textAlign: "left" }}>
            Showing {filteredJobListings.length} of {jobcount} jobs
          </p>
        </div>

        {filteredJobListings.length > 0 ? (
          filteredJobListings.map((job) => (

            <div key={job._id} className="job-cardnn">
              <div className="headingcard">
                <p className="resultheaderjobs" style={{ color: "#4272E8", margin: "0px" }}>{job.role}</p>

                {/* <img className="LOGO" src={image} alt="Company Logo" /> */}

                <div className="buttonsapplyview">
                  {job.status && (
                    <span style={{ marginTop: "10px", fontWeight: "Bold", color: "maroon" }} className={`status-badge ${job.status.toLowerCase()}`}>
                      {job.status === 'hold' ? 'Recruitment Completed, No Longer Accepting Applications' : ''}
                    </span>
                  )}

                  <button
                    className="apply-btnn"
                    onClick={() => handleViewJob(job._id)}
                    disabled={job.status === 'hold'}
                    style={{ backgroundColor: "orange", opacity: job.status === 'hold' ? 0.5 : 1 }}
                  >
                    <div className="logo-textt">
                      <img src={icon5} alt="Apply" />
                      View
                    </div>
                  </button>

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

              <div className="jobdeets">
                <div className="row1">

                  <div className="logo-textt">
                    <img src={icon7} alt="Salary" />
                    <p>Company Name: <strong>{job.companyName}</strong></p>
                  </div>

                  <div className="logo-textt">
                    <img src={icon1} alt="location" />
                    <p>Job Location: <strong>{job.location}</strong></p>
                  </div>

                </div>
                <strong>Job Responsibilities</strong>
                <div className="logo-texttresponsibility" style={{ padding: "0px 20px" }} dangerouslySetInnerHTML={{ __html: job.responsibilities }} />



                <div className="row2">

                  <div className="logo-textt">
                    <img src={icon6} alt="Salary" />
                    <p>{job.experience}</p>
                  </div>

                  <div className="seperator">|</div>

                  <div className="logo-textt">
                    <img src={icon3} alt="Salary" />
                    <p>{job.salary || job.customsalary}</p>
                  </div>
                </div>


                <div className="logo-textt">
                  <img src={icon2} alt="Degree" />
                  {Array.isArray(job.qualifications) && job.qualifications.length > 0 ? (
                    <p>
                      {job.qualifications[0].degree || "Not Specified"} -{" "}
                      {job.qualifications.map(q => q.specialization).join(", ") || "Not specified"}
                    </p>
                  ) : (
                    <p>Not Specified - Not specified</p>
                  )}
                </div>
              </div>

              <div className="endingbar" style={{ marginTop: "10px" }}>

                <div className="logo-textt">
                  <img src={icon4} alt="Skills" />
                  <p style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>Required Skills: <strong className='skill-badge-text' >{job.technicalSkills?.map((skill, index) => (
                    <span key={index} className="skill-badge">{skill}</span>
                  ))}</strong></p>
                </div>

                <div className="logo-textt">
                  <img src={icon4} alt="Skills" />
                  <p>Posted on: <strong>{new Date(job.createdAt).toLocaleDateString()}</strong></p>
                </div>
              </div>

            </div>
          ))
        ) : (
          <p className="nojobs-joblisting">No job postings available.</p>
        )}
      </div>
      <div className="pagination-container">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          &lt; Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next &gt;
        </button>
      </div>
    </div>
  );
};

export default AllJobs;
