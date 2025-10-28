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

const AllJobsSpecific = () => {
  const [jobListings, setJobListings] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const jobsPerPage = 10; // 👈 You can change this as needed

  const handleRepostJob = async (jobId) => {
    const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
    if (!token) return;
  
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/repost`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
  
      const data = await response.json();
      if (response.ok) {
        alert("Job reposted successfully!");
        // Optionally, reload jobs or navigate
      } else {
        alert("Failed to repost job: " + data.message);
      }
    } catch (error) {
      console.error("Error reposting job:", error);
      alert("Error reposting job.");
    }
  };

  const navigate = useNavigate();
  const fetchJobs = async (page) => {
    try {
      const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");

      const response = await fetch(
        `${BACKEND_LOCAL_URL}/api/jobs/employer/jobspecific?page=${page}&limit=${jobsPerPage}`,
        {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );

      const data = await response.json();
      setJobListings(data.jobs);
      setTotalJobs(data.totalJobs); 
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage]);

  const handleUpdateStatus = async (jobId, newStatus) => {
    try {
      const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Failed to update status:', error.message);
        return;
      }

      setJobListings(prev =>
        prev.map(job => job._id === jobId ? { ...job, status: newStatus } : job)
      );
    } catch (err) {
      console.error('Error updating job status:', err);
    }
  };

  const totalPages = Math.ceil(totalJobs / jobsPerPage);

  return (
    <div className="jobcards-container-joblisting" style={{padding:"20px"}}>
<div className="resultsicon">
        <img src={icon} alt="" />
        <p className="resultheaderjobs" style={{ textAlign: "left" }}>
          Showing {jobListings.length} of {totalJobs} jobs
        </p>
      </div>
      
      {jobListings.length > 0 ? (
        jobListings.map((job) => (

          <div key={job._id} className="job-cardnn">
            <div className="headingcard">
          <div class="changesheading">

              <p className="resultheaderjobs" style={{ color: "#4272E8", margin: "0px" }}>{job.role}</p>
              <span
                onClick={() => navigate(`/job-applicants/${job._id}`)}
                style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline', display:"flex" }}
              >
                Applications {job.responseCount}
              </span>
          </div>

              {/* <img className="LOGO" src={image} alt="Company Logo" /> */}

              <div className="buttonsapplyview">
                {job.status && (
                  <span style={{ marginTop: "10px", fontWeight: "Bold", color: "maroon" }} className={`status-badge ${job.status.toLowerCase()}`}>
                    {job.status === 'hold' ? 'Recruitment Completed, No Longer Accepting Applications' : ''}
                  </span>
                )}

                <div>
                  <select
                    value={job.status || ""}
                    onChange={(e) => {
                      const selectedAction = e.target.value;
                      if (selectedAction === "edit") {
                        navigate(`/editjob/${job._id}`);
                      } else if (selectedAction === "repost") {
                        handleRepostJob(job._id);
                      } else {
                        handleUpdateStatus(job._id, selectedAction);
                      }
                    }}
                  >
                    <option value="active">Active</option>
                    <option value="hold">Closed</option>
                    <option value="edit">Edit</option>
                    <option value="repost">Repost</option>
                  </select>
                </div>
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

               <div className="logo-texttresponsibility" style={{ padding: "0px 20px" }} dangerouslySetInnerHTML={{ __html: job.responsibilities }}>
               
              </div>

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
                <p>Required Skills: <strong>{job.technicalSkills?.map((skill, index) => (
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

export default AllJobsSpecific;
