import React from "react";
import "./styles/FreshersJobs.css"; // Import custom CSS
import experience from '../assets/experience.jpeg';
// import experience from '../assets/ui-ux.svg';
import "./styles/JobsLocation.css"; // Custom styles
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const FreshersJobs = () => {

    // const experiencedata = [
    //     {
    //       image: freshers,
    //       title: "Freshers",
    //       description: "Get yourself the big break in tech!"
    //     },
    //     {
    //       image: experience,
    //       title: "Experienced",
    //       description: "Search for the job that suits you the best!"
    //     }
      
    //   ];
  
    const jobsLocationData = [
        {
          image: {experience}, // Location pin icon
          title: "Upto One years",
        },
        {
          image: "",
          title: "Upto 2 years",
        },
        {
          image: "",
          title: "Upto 5 years",
        },
        {
            image: "",
            title: "Upto 6 years",
        },
        {
            image: "",
            title: "Upto 7 years",
        },
        {
            image: "",
            title: "Upto 8 years",
        },
        
        
       
      ];
  
  
    return (
        <div className="JobsLocation">
        <div className="jobs-location-list">
        {jobsLocationData.map((item, index) => (
            <div key={index} className="jobs-location-item">
            <img src={experience} className="jobs-location-icon" alt="img" />
            <p className="jobs-location-text">{item.title}</p>
            </div>
        ))}
        </div>
    </div>
  );
};

export default FreshersJobs;
