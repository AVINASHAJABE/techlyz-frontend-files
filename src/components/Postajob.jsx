import React, { useState,useEffect } from "react";
import "./styles/Postajob.css";
import JobPreviewModal from "./StaticComponents/JobPreviewModal";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;
import { useNavigate } from 'react-router-dom';


const Postajob = () => {

  const [degree, setDegree] = useState("");
  const [branches, setBranches] = useState([""]); // Start with one specialization
  const handleBranchChange = (index, value) => {
    const updated = [...branches];
    updated[index] = value;
    setBranches(updated);
  };

  const addBranch = () => {
    setBranches([...branches, ""]);
  };

  const removeBranch = (index) => {
    const updated = [...branches];
    updated.splice(index, 1);
    setBranches(updated);
  };

  const syncQualificationsToJobData = () => {
    const updatedQualifications = branches.map(branch => ({
      degree,
      specialization: branch,
    }));

    setJobData(prev => ({
      ...prev,
      qualifications: updatedQualifications,
    }));
  };



  const navigate = useNavigate();
  const [employerDetails,setemployerDetails] = useState({
    emailId:"",
    companyName:""
  })
  const [salaryValue, setSalaryValue] = useState("");
 
  const handleSalaryChange = (e) => {
    handleChange(e); // keep your original handler if it updates formData
    setSalaryValue(e.target.value);
  };
  
  // const handleChangeEmail = (e) => {
  //   const { name, value } = e.target;
  //   setEmailId(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
  // };
  const [jobData, setJobData] = useState({
    role: "",
    location: "",
    openings: "",
    salary: "",
    companyDetails: "",
    responsibilities: "",
    qualifications: [],
    aggregateMarks: "",
    technicalSkills: "",
    additionalSkills: "",
    experience: "",
    emailid: "",
    // jobcategory:"",
    // department:"", 
    jobtype:""

  });

  
  const handleChange = (e) => {
    setJobData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');

    const finalSalary =
      jobData.salary === "addcustom"
        ? `${jobData.customsalary} LPA`
        : `${jobData.salary}`;

    const transformedQualifications = branches.map(branch => ({
      degree: degree,
      specialization: branch
    }));

    const jobToSubmit = {
      ...jobData,
      salary: finalSalary,
      companyName: employerDetails.companyName,
      qualifications: transformedQualifications //Need to change this
    };

      
    const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobData`, {
      method: "POST",
      body: JSON.stringify(jobToSubmit),
      headers: {
        "Content-Type": "application/json",
        'Authorization': `Bearer ${token}`
      },
    });

    if (response.ok) {
      navigate('/jobposted')
      // alert('Job Posted Successfully!')
      const receivedJobDetails = await response.json();
      console.log("Received job details", receivedJobDetails);
      // setTimeout(() => {
      //   navigate('/');
      // }, 3000);
    } else {
      alert("Registration failed. Please try again.");
    }

    
    
  };

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
  };
  
  // ViewJS portal 
  const [showModal, setShowModal] = useState(false);
  

  useEffect(() => {
    const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");

    const fetchEmployer = async () => {
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        setemployerDetails(prev => ({
          ...prev,
          emailId: data.emailId || "",
          companyName: data.companyName || ""
        }));
      } catch (err) {
        console.error("Failed to fetch employer:", err);
      }
    };

    fetchEmployer();
  }, []);


  return (
    <div className="postjob-wrapper">
      <h2 className="form-title">Post A Job</h2>
      <form id="jobPostingForm" onSubmit={handleSubmit}>

        <div className="form-group" style={{ width: "50%" }}>
          <label>Company Name</label>
          <input type="text" name="location" value={employerDetails.companyName} required  />
        </div>

        <div className="form-group" style={{width: "50%"}}>
          <label>Role/Designation*</label>
          <input type="text" name="role" required onChange={handleChange} />
        </div>

        <div className="form-group" style={{width: "50%"}}>
          <label>Location*</label>
          <input type="text" name="location" required onChange={handleChange} />
        </div>

       
        {/* <div className="form-group" style={{ marginTop: "10px", width: "50%" }}>
          <label>Job Category*</label>
          <div>
            <select name="jobcategory" required onChange={handleChange} style={{ color: "rgb(128,128,128)" }}>
              <option value="">Select Job Category</option>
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

        <div className="form-group" style={{ marginTop: "10px", width: "50%" }}>
          <label>Department*</label>
          <div>
            <select name="department" required onChange={handleChange} style={{ color: "rgb(128,128,128)" }}>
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

        <div className="form-group" style={{ marginTop: "10px", width: "50%" }}>
          <label>Job Type*</label>
          <div>
            <select name="jobtype" required onChange={handleChange} style={{ color: "rgb(128,128,128)" }}>
              <option value="">Select Job Type</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
              <option value="WFH">Work From Home</option>
              <option value="Hybrid">Hybrid</option>
            </select>

          </div>
        </div>



        <div className="form-group row">
          <div>
            <label>No. of Openings*</label>
            <input type="number" name="openings" required onChange={handleChange} />
          </div>
          <div style={{ marginTop: "10px", width:"50%" }}>
          <div>
          <label style={{marginTop:"-10px"}}>Salary Range*</label>
              <select
                name="salary"
                required
                onChange={handleSalaryChange}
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
                <option value="addcustom">Other (Lakhs)</option>
              </select>
          </div>  
            {salaryValue === "addcustom" && (
              <div className="customSal">
                <input type="number" name="customsalary" required placeholder="Other" onChange={handleChange} />
              </div>
            )}
        </div>
        </div>

        <div className="form-group" style={{ marginTop: "10px", width:"50%" }}>
        <label>Experience*</label>
          <div>
            <select name="experience" required onChange={handleChange} style={{color:"rgb(128,128,128)"}}>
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
            onBlur={(e) => setJobData({ ...jobData, companyDetails: e.target.innerHTML })}
            dangerouslySetInnerHTML={{ __html: jobData.companyDetails }}
            onChange={handleChange}
          />
        </div>


        <div className="form-group">
          <label>Responsibilities*</label>

          {/* Formatting Toolbar */}
          <div className="toolbar">
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("bold")}><b>B</b></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("italic")}><i>I</i></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertOrderedList")}>1.</button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("underline")}><u>U</u></button>
            <button type="button" className="toolbar-btn" onClick={() => applyFormat("insertUnorderedList")}>•</button>
          </div>

          {/* Editable Text Box */}
          <div
            className="text-editor"
            contentEditable
            onBlur={(e) => setJobData({ ...jobData, responsibilities: e.target.innerHTML })}
            dangerouslySetInnerHTML={{ __html: jobData.responsibilities }}
            onChange={handleChange}
          />
        </div>


        <div className="form-group row" style={{ marginTop: "10px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
          <label>Qualifications*</label>

          {/* Degree field */}
          <div>
            <select
              name="degree"
              required
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              style={{ color: degree ? "black" : "rgb(128,128,128)" }}
            >
              <option value="">Select Degree*</option>
              <option value="Diploma">Diploma</option>
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
            </select>
          </div>

          {/* Container for stacking specializations */}
          <div style={{  display: "flex", flexDirection: "column", gap: "10px" }}>
            {branches.map((branch, index) => (
              <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <select
                  name="specialization"
                  required
                  value={branch}
                  onChange={(e) => handleBranchChange(index, e.target.value)}
                  style={{ color: branch ? "black" : "rgb(128,128,128)" }}
                >
                  <option value="">Specialization*</option>
                  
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

                {branches.length > 1 && (
                  <button type="button" onClick={() => removeBranch(index)} style={{ color: "red" }}>
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={addBranch}
          style={{ marginTop: "10px", backgroundColor: "#007bff", color: "white", padding: "5px 10px", border: "none", borderRadius: "4px" }}
        >
          + Add Specialization
        </button>



        <div className="form-group" style={{width: "50%"}}>
          <label>Aggregate marks % (optional)</label>
          <input type="text" name="aggregateMarks" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Technical Skills Required*</label>
          <input type="text" name="technicalSkills" required onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Additional Skills</label>
          <input type="text" name="additionalSkills" onChange={handleChange} />
        </div>

        <div className="form-group" >
          <label>Email Id (Applications will be received on this email ID)</label>
          <input
        type="email"
        name="emailid"
        value={employerDetails.emailId}
        className="inputpostajob"
        style={{ width: "50%" }}
      />
        </div>
        <div className="button-group">
          <button type="submit" className="submit-button" >Publish</button>
          <button type="button" className="submit-button"  onClick={() => {
            syncQualificationsToJobData();
            setShowModal(true)}}>Save and Preview</button>
        </div>

        <JobPreviewModal showModal={showModal} setShowModal={setShowModal} job={jobData} />
      </form>
    </div>
  );
};

export default Postajob;
