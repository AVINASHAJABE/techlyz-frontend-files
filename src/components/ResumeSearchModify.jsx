import React, { useState } from "react";
import "./styles/Resumesearch.css";
import { useNavigate, useLocation } from "react-router-dom";

const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const ResumeSearchModify = () => {
  const [openSection, setOpenSection] = useState(null);
  const navigate = useNavigate();

  const location = useLocation();
  const prefilled = location.state?.filters;

  // Single state for all form fields
  const [formData, setFormData] = useState(
    prefilled || {
      jobStatus: "",
      role: "",
      qualification: "",
      branch: "",
      experience: "",
      location: "",
      skills: "",
      college: "",
      gender: "",
    }
  );

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = async () => {
    // Ensure skills is always an array
    const processedSkills =
      Array.isArray(formData.skills)
        ? formData.skills
        : formData.skills.split(",").map((s) => s.trim());
  
    const payload = {
      ...formData,
      skills: processedSkills,
    };
    console.log(payload);
  
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/search`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      const result = await response.json();
      console.log("Matched User", result);
      localStorage.setItem("resumeSearchFilters", JSON.stringify(result));
      navigate("/resume-result", { state: { results: result, filters: payload } });
    } catch (err) {
      console.error("Search error:", err);
    }
  };
  
  return (
    <div className="page-container">
      {/* Main Big Card with Sections */}
      <div className="main-card">
        {/* Job Search (Always Visible) */}
        <div className="job-search-section">
          <p className="job-search-title">Resume Search</p>
          <div className="section-content">
            <label>Current Job Status*</label>
            <select name="jobStatus" value={formData.jobStatus} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Employed">Employed</option>
              <option value="Job Seeker">Job Seeker</option>
              <option value="Pursuing a course, job search on hold">
                Pursuing a course, job search on hold
              </option>
            </select>

            <label>Role/Designation*</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
            />

            {/* Two Dropdowns in One Line */}
            <div className="dual-dropdown">
              <div className="dropdown-container">
                <label>Qualification*</label>
                <select
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                >
                  <option value="">Select Qualification</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelors">Bachelors</option>
                  <option value="Masters">Masters</option>
                </select>
              </div>
              <div className="dropdown-container">
                <label>Specialization*</label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                >
                  <option value="">Branch</option>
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

            <label>Experience*</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            >
              <option value="">Select Experience</option>
              <option value="Fresher">Fresher</option>
              <option value="1 year">1 year</option>
              <option value="2 years">2 years</option>
              <option value="3 years">3 years</option>
              <option value="5 years+">5 years +</option>
              <option value="10 years+">10 years +</option>
            </select>

            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
        </div>
        {/* Other Sections (Collapsible) */}
        {[
          { key: "skills", label: "Technical Skills" },
          { key: "college", label: "College/University" },
          { key: "gender", label: "Gender" },
        ].map((section, index) => (
          <div key={index} className="collapsible-section">
            <div
              className="section-header"
              onClick={() => toggleSection(index)}
            >
              <p>{section.label}</p>
              <button className="toggle-button">
                {openSection === index ? "▲" : "▼"}
              </button>
            </div>

            {openSection === index && (
              <input
                placeholder={`Enter ${section.label}`}
                name={section.key}
                value={formData[section.key]}
                onChange={handleChange}
              />
            )}
          </div>
        ))}

        {/* Search Button */}
        <div className="search-button-container">
          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* Right Section with Image */}
      <div className="right-section">
        <img
          className="image-containerr"
          src="/src/assets/techlyzsize.png"
          alt="Right section visual"
        />
      </div>
    </div>
  );
};

export default ResumeSearchModify;
