import React, { useState } from 'react';
import "./styles/JobSearchBar.css";

const JobSearchBar = ({ onSearch, hideExperience = false }) => {
  const [branch, setBranch] = useState('');
  const [qualification, setQualification] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('')

  const handleSearch = () => {
    onSearch({ branch, qualification, location, experience });  // pass all fields to parent
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar-wrapper">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Role, Skill"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          />
        </div>
        <div className="divider"></div>
        <div className="search-input-wrapper">
          <select
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className='qualification-option'
          >
            <option value="">Select Qualification</option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelors">Bachelors</option>
            <option value="Masters">Masters</option>
          </select>
        </div>
        <div className="divider"></div>
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="search-input"
          />
        </div>
        {!hideExperience && (
          <>
            <div className="divider"></div>
            <div className="search-input-wrapper">
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className='qualification-option'
              >
                <option value="">Select Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="1+ year">1+ year</option>
                <option value="3+ years">3+ years</option>
                <option value="5+ years">5+ years</option>
                <option value="10+ years">10+ years</option>
                <option value="15+ years">15+ years</option>
              </select>
            </div>
          </>
        )}
        <button className="search-button" onClick={handleSearch}>Search</button>
      </div>
    </div>
  );
};

export default JobSearchBar;
