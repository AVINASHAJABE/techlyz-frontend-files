import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
import icon1 from '../assets/location.svg';
import icon2 from '../assets/skills.svg';
import icon3 from '../assets/rupees.svg';
import icon4 from '../assets/target.svg';
import icon5 from '../assets/apply.svg';
import icon6 from '../assets/experience.png';
import icon7 from '../assets/buildingg.png'
import icon from '../assets/searchicon.svg'

const AllJobsSpecificAdmin = () => {
  const [jobListings, setJobListings] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const jobsPerPage = 10; // 👈 You can change this as needed
  const { employerId } = useParams();


  const navigate = useNavigate();
  const fetchJobs = async (page) => {
    try {
      
      const response = await fetch(
        `${BACKEND_LOCAL_URL}/api/jobs/employer/jobspecific/admin/${employerId}?page=${page}&limit=${jobsPerPage}`
      );

      const data = await response.json();
      setJobListings(data.jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage]);

  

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
                    defaultValue=""
                    onChange={(e) => {
                      const selectedAction = e.target.value;
                      if (selectedAction === "delete") {
                        //DELETE LOGIC
                      }
                    }}
                  >
                    <option value="" disabled>Select options</option>
                    <option value="delete">Delete</option>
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

export default AllJobsSpecificAdmin;
