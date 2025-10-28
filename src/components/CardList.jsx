import React from "react";
import "./styles/CardList.css"; // Import the custom CSS
import cardimage1 from '../assets/Mechanical.svg';
import cardimage2 from '../assets/Management.svg';
import cardimage3 from '../assets/Electrical.png';
import cardimage5 from '../assets/Auronautical.svg';
import cardimage6 from '../assets/Marine.svg';
import cardimage7 from '../assets/Textile.svg';
import cardimage8 from '../assets/Petroleum.svg';
import cardimage9 from '../assets/Biotechnology.svg';
import cardimage10 from '../assets/Automobile.svg';
import cardimage4 from '../assets/Chemical.svg';
import cardimage11 from '../assets/Civil.svg';

const CardList = () => {
  const jobsLocationData = [
    {
      image: {cardimage1}, // Location pin icon
      title: "Datascience",
    },
    {
      image: {cardimage2},
      title: "DevOps",
    },
    {
      image: {cardimage3},
      title: "Machine Learning",
    },
    {
      image: {cardimage4},
      title: "Industrial Engineering",
    },
    {
      image: {cardimage5},
      title: "Content writing",
    },
    {
      image: {cardimage6},
      title: "SDE",
    },
   
    
  ];
    // const data = [
    //     {
    //       image: "https://d2zxo3dbbqu73w.cloudfront.net/fwasset-live/39f7eef1/images/home-page/it_software.svg",
    //       title: "Computer Science",
    //       description: "This is the first card description."
    //     },
    //     {
    //       image: cardimage1,
    //       title: "Mechanical",
    //       description: "This is the second card description."
    //     },
    //     {
    //       image: cardimage2,
    //       title: "Management",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage3,
    //       title: "Electrical",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage4,
    //       title: "Chemical",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage5,
    //       title: "Aeronautical",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage6,
    //       title: "Marine",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage7,
    //       title: "Textile",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage8,
    //       title: "Petroleum",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage10,
    //       title: "Automobile",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage9,
    //       title: "Biotechnology",
    //       description: "This is the third card description."
    //     },
    //     {
    //       image: cardimage11,
    //       title: "Civil",
    //       description: "This is the third card description."
    //     }
    //   ];
  return (
      // <div className="CardList">
      //     <h3>Job by Skills
      //     </h3>
      //     <div className="card-container">
      //         {data.map((item, index) => (
      //             <div key={index} className="custom-card">
      //                 <img src={item.image} className="card-image" alt={item.title} />
      //                 <div className="card-content">
      //                     <h5 className="card-title">{item.title}</h5>
      //                     <p className="card-text">{item.description}</p>
      //                 </div>
      //             </div>
      //         ))}
      //     </div>

        
      // </div>
      <div className="JobsLocation">    
        <div className="jobs-location-list">
          {jobsLocationData.map((item, index) => (
            <div key={index} className="jobs-location-item">
              <img src={cardimage2} className="jobs-location-icon"  />
              <p className="jobs-location-text">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
  );
};

export default CardList;
