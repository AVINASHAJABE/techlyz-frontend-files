import React from "react";
import "./staticstyles/JobPreview.css";
import icon1 from '../../assets/location.svg';
import icon2 from '../../assets/skills.svg';
import icon3 from '../../assets/rupees.svg';
import icon4 from '../../assets/target.svg';
import image from '../assetss/LOGO.png';

const JobPreviewModal = ({ showModal, setShowModal, job }) => {
  if (!showModal) return null;

  const isJobFilled = job && job.role && job.companyDetails;
  console.log(job);

  return (
    <div className="modal-overlay1">
      <div className="modal1">
        <button className="close-button" onClick={() => setShowModal(false)}>✖</button>
        <h2 style={{ marginBottom: "20px" }}>Job Preview</h2>

        {isJobFilled ? (
          <div className="job-card flexx">
            <h4>{job.role}</h4>

            <div className="logo-text">
              <img src={icon1} alt="Company" />
              <p>Location: <strong>{job.location}</strong></p>
            </div>

            <div className="logo-text">
              <p>Job Category: <strong>{job.jobcategory}</strong></p>
            </div>

            <div className="logo-text">
              <p>Number of Openings: <strong>{job.openings}</strong></p>
            </div>

            <div className="logo-text">
              <p>Company Details: <strong><div dangerouslySetInnerHTML={{__html: job.companyDetails }} /></strong></p>
            </div>

            <div className="logo-text">
              <p>Responsibilities: <strong><div dangerouslySetInnerHTML={{__html: job.responsibilities }} /></strong></p>
            </div>

            

            <div className="logo-textt">
              <img src={icon2} alt="Degree" />
              {Array.isArray(job.qualifications) && job.qualifications.length > 0 ? (
                <p><strong>
                  {job.qualifications[0].degree || "Not Specified"} -{" "}
                  {job.qualifications.map(q => q.specialization).join(", ") || "Not specified"}
                </strong>
                </p>
              ) : (
                <p>Not Specified - Not specified</p>
              )}
            </div>

            <div className="logo-text">
              <img src={icon3} alt="Salary" />
              <p>Salary: <strong>{job.salary || "Not Specified"}</strong></p>
            </div>

            <div className="logo-text">
              <img src={icon4} alt="Skills" />
              <p>Skills Required: <strong>{job.technicalSkills || "Not Specified"}</strong></p>
            </div>
          </div>
        ) : (
          <p style={{ color: "#888", fontStyle: "italic" }}>
            Please fill out some job details before previewing.
          </p>
        )}
      </div>
    </div>
  );
};

export default JobPreviewModal;
