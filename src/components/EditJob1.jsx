import React, { useState,useEffect } from "react";
import "./styles/Postajob.css";
import { useParams,useNavigate } from 'react-router-dom';

const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const EditJob1 = () => {
    const { jobId } = useParams();
  const navigate = useNavigate();

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
  };

  const [formData, setFormData] = useState({
    role: '',
    companyName: '',
    location: '',
    salary: '',
    customsalary: '',
    experience: '',
    jobcategory: '',
    department: '',
    openings: '',
    companyDetails: '',
    responsibilities: '',
    degree: '',
    branch: '',
    aggregateMarks: '',
    technicalSkills: '',
    additionalSkills: '',
    emailid: '',
    status: '',
   
  });
  

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const updatedData = {
    ...formData,
    qualifications: {
      degree: formData.degree,
      branch: formData.branch
    }
  };

  // Fetch existing job data
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobDetails/${jobId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Failed to fetch job details');
        }

        setFormData({
            role: data.role || '',
            companyName: data.companyName || '',
            location: data.location || '',
            salary: data.salary || '',
            customsalary: data.customsalary || '',
            experience: data.experience || '',
            jobcategory: data.jobcategory || '',
            department: data.department || '',
            openings: data.openings || '',
            companyDetails: data.companyDetails || '',
            responsibilities: data.responsibilities || '',
            qualifications: data.qualifications || [],
            aggregateMarks: data.aggregateMarks || '',
            technicalSkills: data.technicalSkills || '',
            additionalSkills: data.additionalSkills || '',
            emailid: data.emailid || '',
            status: data.status || '',  // assuming status is part of job state
          });
          
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/update`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to update job');
      }

      alert('Job updated successfully');
      navigate('/employer-dashboard'); // or wherever you want to go
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading job data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="postjob-wrapper">
      <h2 className="form-title">Post A Job</h2>
      <form id="jobPostingForm" onSubmit={handleSubmit}>

        <div className="form-group" style={{ width: "50%" }}>
          <label>Company Name</label>
          <input type="text" name="location" value={formData.companyName}   onChange={handleChange}  />
        </div>

        <div className="form-group" style={{width: "50%"}}>
          <label>Role/Designation*</label>
          <input type="text" name="role"   value={formData.role} onChange={handleChange} />
        </div>

        <div className="form-group" style={{width: "50%"}}>
          <label>Location*</label>
          <input type="text" name="location"   value={formData.location} onChange={handleChange} />
        </div>

       
        <div className="form-group" style={{ marginTop: "10px", width: "50%" }}>
          <label>Job Category*</label>
          <div>
            <select name="jobcategory"   onChange={handleChange} style={{ color: "rgb(128,128,128)" }} value={formData.jobcategory}>
              <option value="">Select Job Category</option>
              <option value="Aeronautical Engineering">Aeronautical Engineering</option>
              <option value="Aerospace Engineering (Space Tech Focus)">Aerospace Engineering (Space Tech Focus)</option>
              <option value="Agriculture Engineering">Agriculture Engineering</option>
              <option value="Architecture">Architecture</option>
              <option value="Automobile Engineering">Automobile Engineering</option>
              <option value="Biotechnology">Biotechnology</option>
              <option value="Biomedical Engineering">Biomedical Engineering</option>
              <option value="Chemical Engineering">Chemical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Education & Research">Education & Research</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Electronics & Communication Engineering">Electronics & Communication Engineering</option>
              <option value="Environmental Engineering">Environmental Engineering</option>
              <option value="Food Technology">Food Technology</option>
              <option value="Healthcare (Hospital Management)">Healthcare (Hospital Management)</option>
              <option value="IT / Computer Science (CS)">IT / Computer Science (CS)</option>
              <option value="Instrumentation Engineering">Instrumentation Engineering</option>
              <option value="Logistics & Supply Chain Management">Logistics & Supply Chain Management</option>
              <option value="Marine Engineering">Marine Engineering</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Mechatronics Engineering">Mechatronics Engineering</option>
              <option value="Metallurgical Engineering">Metallurgical Engineering</option>
              <option value="Mining Engineering">Mining Engineering</option>
              <option value="Oil & Gas Industry">Oil & Gas Industry</option>
              <option value="Petroleum Engineering">Petroleum Engineering</option>
              <option value="Pharmaceutical">Pharmaceutical</option>
              <option value="Textile Engineering">Textile Engineering</option>
            </select>

          </div>
        </div>

        {/* <div className="form-group" style={{ marginTop: "10px", width: "50%" }}>
          <label>Department*</label>
          <div>
            <select name="department"   onChange={handleChange} style={{ color: "rgb(128,128,128)" }} value={formData.department}>
              <option value="">Select Department</option>
              <option value="Administration & Facilities Management">Administration & Facilities Management</option>
              <option value="Business Development">Business Development</option>
              <option value="Corporate Communications & Public Relations (PR)">Corporate Communications & Public Relations (PR)</option>
              <option value="Customer Service & Experience">Customer Service & Experience</option>
              <option value="Data Analytics & Business Intelligence">Data Analytics & Business Intelligence</option>
              <option value="Design (Creative/Product)">Design (Creative/Product)</option>
              <option value="Digital Transformation & Innovation">Digital Transformation & Innovation</option>
              <option value="Engineering">Engineering</option>
              <option value="Finance & Accounting">Finance & Accounting</option>
              <option value="Health, Safety & Environment (HSE)">Health, Safety & Environment (HSE)</option>
              <option value="Human Resources (HR)">Human Resources (HR)</option>
              <option value="Information Technology (IT)">Information Technology (IT)</option>
              <option value="Internal Audit">Internal Audit</option>
              <option value="Investor Relations">Investor Relations</option>
              <option value="Legal, Compliance & Risk Management">Legal, Compliance & Risk Management</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Marketing">Marketing</option>
              <option value="Procurement / Purchasing">Procurement / Purchasing</option>
              <option value="Product Management">Product Management</option>
              <option value="Production Planning & Control">Production Planning & Control</option>
              <option value="Quality Assurance / Quality Control (QA/QC)">Quality Assurance / Quality Control (QA/QC)</option>
              <option value="Research & Development (R&D)">Research & Development (R&D)</option>
              <option value="Sales">Sales</option>
              <option value="Security (Cyber & Physical)">Security (Cyber & Physical)</option>
              <option value="Strategy & Planning">Strategy & Planning</option>
              <option value="Supply Chain & Logistics">Supply Chain & Logistics</option>
              <option value="Sustainability / ESG">Sustainability / ESG</option>
              <option value="Training & Development">Training & Development</option>
              <option value="Warehouse & Inventory Management">Warehouse & Inventory Management</option>
            </select>

          </div>
        </div> */}



        <div className="form-group row">
          <div>
            <label>No. of Openings*</label>
            <input type="number" name="openings"   onChange={handleChange} value={formData.openings} />
          </div>
          <div style={{ marginTop: "10px", width:"50%" }}>
          <div>
          <label style={{marginTop:"-10px"}}>Salary Range*</label>
              <select
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                style={{ color: "rgb(128,128,128)", margin: "0px" }}
              >
                <option value="">Select Salary Range (LPA)*</option>
                <option value="Open">Open</option>
                <option value="Not a constraint">Not a Constraint</option>
                <option value="Negotiable">Negotiable</option>
                <option value="Upto 1L">Upto 1L</option>
                <option value="Upto 3L">Upto 3L</option>
                <option value="Upto 5L">Upto 5L</option>
                <option value="Upto 7L">Upto 7L</option>
                <option value="Upto 10L">Upto 10L</option>
                <option value="Upto 12L">Upto 12L</option>
                <option value="addcustom">Other*</option>
              </select>
          </div>  
            {/* {salaryValue === "addcustom" && (
              <div className="customSal">
                <input type="number" name="customsalary"   placeholder="Other" onChange={handleChange} />
              </div>
            )} */}

     
        </div>
        </div>

        
        <div className="form-group" style={{ marginTop: "10px", width:"50%" }}>
        <label>Experience*</label>
          <div>
            <select name="experience"   onChange={handleChange} style={{color:"rgb(128,128,128)"}} value={formData.experience}>
              <option  value="">Select Experience</option>
              <option value="Fresher">Fresher</option>
              <option value="1+ year">1+ year</option>
              <option value="3+ years">3+ years</option>
              <option value="5+ years">5+ years</option>
              <option value="10+ years">10+ years</option>
              <option value="15+ years">15+ years</option>
            </select>
          </div>        
        </div>

        <div className="form-group">
          <label>Company Details*</label>

          {/* Toolbar for formatting */}
          <div className="toolbar">
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("bold")}><b>B</b></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("italic")}><i>I</i></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("underline")}><u>U</u></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertOrderedList")}>1.</button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertUnorderedList")}>•</button>
          </div>

          {/* Editable Text Box */}
          <div
            className="text-editor"
            contentEditable
            onBlur={(e) => setFormData(prev => ({ ...prev, companyDetails: e.target.innerHTML }))}
            dangerouslySetInnerHTML={{ __html: formData.companyDetails }}
            onChange={handleChange}
            value={formData.companyDetails}
          />
        </div>


        <div className="form-group">
          <label>Responsibilities*</label>
          {/* Formatting Toolbar */}
          <div className="toolbar">
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("bold")}><b>B</b></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("italic")}><i>I</i></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("underline")}><u>U</u></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertOrderedList")}>1.</button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertUnorderedList")}>•</button>
          </div>

          {/* Editable Text Box */}
          <div
            className="text-editor"
            contentEditable
            onBlur={(e) => setFormData(prev => ({ ...prev, responsibilities: e.target.innerHTML }))}
            dangerouslySetInnerHTML={{ __html: formData.responsibilities }}
            onChange={handleChange}
            value={formData.responsibilities}
          />

        </div>

        <div className="form-group row" style={{ marginTop: "10px" }}>
        <label>Qualifications*</label>

          <div>
            <select name="degree" onChange={handleChange} style={{color:"rgb(128,128,128)"}} value={formData.qualifications[0].degree}>
              <option value="">Select Degree*</option>
              <option value="Diploma">Diploma</option>
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
            </select>
          </div>

          <div>
            <select name="specialization" onChange={handleChange} style={{ color: "rgb(128,128,128)" }} value={formData.qualifications[0].specialization}>
              <option value="">Specialization*</option>
              {/* <option value="Aeronautical Engineering">Aeronautical Engineering</option> */}
              <option value="IT / Computer Science (CS)">IT / Computer Science (CS)</option>
              <option value="Aeronautical Engineering">Aeronautical Engineering</option>
              <option value="Aerospace Engineering">Aerospace Engineering</option>
              <option value="Agriculture Engineering">Agriculture Engineering</option>
              <option value="Architecture">Architecture</option>
              <option value="Arts">Arts</option>
              <option value="Automobile Engineering">Automobile Engineering</option>
              <option value="Biomedical Engineering">Biomedical Engineering</option>
              <option value="Biotechnology">Biotechnology</option>
              <option value="Broadcast Engineering">Broadcast Engineering</option>
              <option value="Chemical Engineering">Chemical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Commerce (BFSI)">Commerce (BFSI)</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Electronics & Communication Engineering">Electronics & Communication Engineering</option>
              <option value="Environmental Engineering">Environmental Engineering</option>
              <option value="Food Technology & Engineering">Food Technology & Engineering</option>
              <option value="Health Systems Engineering">Health Systems Engineering</option>
              <option value="Industrial Engineering">Industrial Engineering</option>
              <option value="Instrumentation Engineering">Instrumentation Engineering</option>
              <option value="Logistics & Supply Chain Engineering">Logistics & Supply Chain Engineering</option>
              <option value="Marine Engineering">Marine Engineering</option>
              <option value="Materials Engineering">Materials Engineering</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Mechatronics Engineering">Mechatronics Engineering</option>
              <option value="Media Technology Engineering">Media Technology Engineering</option>
              <option value="Medical Imaging Engineering">Medical Imaging Engineering</option>
              <option value="Metallurgical Engineering">Metallurgical Engineering</option>
              <option value="Mining Engineering">Mining Engineering</option>
              <option value="Nuclear Engineering">Nuclear Engineering</option>
              <option value="Oil & Gas Engineering">Oil & Gas Engineering</option>
              <option value="Petroleum Engineering">Petroleum Engineering</option>
              <option value="Pharmaceutical Engineering">Pharmaceutical Engineering</option>
              <option value="Science">Science</option>
              <option value="Sound Engineering">Sound Engineering</option>
              <option value="Sports Engineering">Sports Engineering</option>
              <option value="Supply Chain Engineering">Supply Chain Engineering</option>
              <option value="Textile Engineering">Textile Engineering</option>
            </select>
          </div>

        </div>

        <div className="form-group" style={{width: "50%"}}>
          <label>Aggregate marks</label>
          <input type="text" name="aggregateMarks"   onChange={handleChange} value={formData.aggregateMarks} />
        </div>

        <div className="form-group">
          <label>Technical Skills Required*</label>
          <input type="text" name="technicalSkills"   onChange={handleChange} value={formData.technicalSkills} />
        </div>

        <div className="form-group">
          <label>Additional Skills</label>
          <input type="text" name="additionalSkills" onChange={handleChange} value={formData.additionalSkills} />
        </div>

        <button type="submit" className="submit-button" style={{width: "20%", marginRight:"20px"}}>Update</button>
        
      </form>
    </div>
  )
}

export default EditJob1