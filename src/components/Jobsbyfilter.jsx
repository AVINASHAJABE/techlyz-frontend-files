import React, { useState } from 'react';
import './styles/jobsbyfilter.css';
import JobsLocation from './JobsLocation';  // Importing components
import CardList from './CardList';
import FreshersJobs from './FreshersJobs';
import myImage from '../assets/adbanner1.jpeg'
import myImage2 from '../assets/adbanner2.jpeg'
import myImage3 from '../assets/adbanner3.jpeg'
import myImage4 from '../assets/adbanner4.jpeg'



const Jobsbyfilter = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Location", "Skills", "Experience"];

  return (
    <div className="Jobsbyfilter-wrapper">
      <h3>Education Abroad</h3>
    <div className="jobsbyfilter-container">
      
      {/* <h3>Education Abroad</h3> */}
      <div className="card2-newfilter">
        <img src={myImage} alt="image" />
      </div>
      <div className="card2-newfilter">
        <img src={myImage2} alt="image" />
        
      </div>
      <div className="card2-newfilter" style={{cursor:"pointer"}} onClick={() => window.location.href = "https://www.skillsoftoverseaseducation.com"}>
        <img src={myImage3} alt="image" />
        
      </div>
      <div className="card2-newfilter" style={{cursor:"pointer"}} onClick={() => window.location.href = "https://www.skillsoftoverseaseducation.com"}>
        <img src={myImage4} alt="image" />
      </div>
        
    </div>
    </div>
  );
};

export default Jobsbyfilter;
