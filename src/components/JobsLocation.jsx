import React from "react";
import "./styles/JobsLocation.css"; // Custom styles

const JobsLocation = () => {

  const jobsLocationData = [
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png", // Location pin icon
      title: "Mumbai, Maharashtra",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
      title: "Pune, Maharashtra",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
      title: "Chennai, Tamil Nadu",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
      title: "Bangalore, Karnataka",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
      title: "Hyderabad, Telangana",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
      title: "Gurgaon, NCR",
    },
    
  ];

  return (
    <div className="JobsLocation">
        <div className="jobs-location-list">
        {jobsLocationData.map((item, index) => (
            <div key={index} className="jobs-location-item">
            <img src={item.image} className="jobs-location-icon" alt={item.title} />
            <p className="jobs-location-text">{item.title}</p>
            </div>
        ))}
        </div>
    </div>
  );
};

export default JobsLocation;
