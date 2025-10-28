import React, {useState} from 'react';
import './styles/Hero.css';
import { useNavigate } from 'react-router-dom';


import Typewriter from "typewriter-effect";
import JobSearchBar from './JobSearchBar';


const Hero = () => {
    const [branch, setBranch] = useState('');
    const [qualification, setQualification] = useState('');
    const [location, setLocation] = useState('');

    const navigate = useNavigate();

    const handleSearch = ({ branch, qualification, location }) => {
      const queryParams = new URLSearchParams();
      if (branch) queryParams.append("branch", branch);
      if (qualification) queryParams.append("qualification", qualification);
      if (location) queryParams.append("location", location);
      navigate(`/alljobs?${queryParams.toString()}`);

    };
    
  return (
    <header className="hero">
      <p className='text2'>
      Your pathway to  Tech Career Excellence: <span style={{fontStyle:"italic"}}>from</span>
      
      <Typewriter
        options={{
          strings: ["Campus to Corporate and Beyond"],
          autoStart: true,
          loop: true, // Keeps the effect running continuously
          delay: 70, // Speed of typing
          deleteSpeed: 30, // Speed of deleting text
        }}
      />
      
      
      </p>
      <p className='text3'>Find your dream tech jobs!</p>
      {/* <div className="search-bar-container">
        <div className="search-bar-wrapper">
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="IT, Mechanical, Civil"
            />
          </div>
          <div className="divider"></div>
          <div className="search-input-wrapper">
            <select className='qualification-option'>
              <option value="">Qualifications</option>
              <option value="Bachelors">Diploma</option>
              <option value="Masters">Bachelors</option>
              <option value="PhD">Masters</option>
            </select>
          </div>
          <div className="divider"></div>
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Location"
            />
          </div>
          <button className="search-button">Find Jobs</button>
        </div>
      </div> */}
      <JobSearchBar onSearch={handleSearch} hideExperience={true} />
      <p style={{ textAlign: "center", fontWeight:"400;", fontSize: "20px"}}>
        Better skills lead to better opportunities—<strong>never stop learning!</strong>
      </p>
    </header>
  );
};

export default Hero;
