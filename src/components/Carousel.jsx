import React from "react";
import "./styles/Carousel.css";
import image1 from "../assets/Top Employers.png"; // Only one image
import cardimage1 from '../assets/Mechanical.svg';
import cardimage2 from '../assets/Management.svg';
import cardimage3 from '../assets/Electrical.svg';
import cardimage5 from '../assets/Auronautical.svg';
import cardimage6 from '../assets/Marine.svg';
import cardimage7 from '../assets/Textile.svg';
import cardimage8 from '../assets/Petroleum.svg';
import cardimage9 from '../assets/Biotechnology.svg';
// import cardimage99 from '../assets/Carimage.svg';
import cardimage4 from '../assets/Chemical.svg';
import cardimage11 from '../assets/Civil.svg';


const Carousel = () => {

  const data = [
          
          {
            image: cardimage1,
            title: "Mechanical",
          
          },
          {
            image: cardimage3,
            title: "Electrical",
            
          },
          {
            image: cardimage4,
            title: "Chemical",
            
          },
          {
            image: "https://d2zxo3dbbqu73w.cloudfront.net/fwasset-live/39f7eef1/images/home-page/it_software.svg",
            title: "Computer Science/IT",
             
          },
          {
            image: cardimage5,
            title: "Aeronautical",
            
          },
          {
            image: cardimage6,
            title: "Marine",
            
          },
          {
            image: cardimage7,
            title: "Textile",
            
          },
          {
            image: cardimage8,
            title: "Petroleum",
            
          },
          
          {
            image: cardimage9,
            title: "Biotechnology",
            
          },
          {
            image: cardimage11,
            title: "Civil",
            
          },
          {
            image: "https://d2zxo3dbbqu73w.cloudfront.net/fwasset-live/39f7eef1/images/home-page/it_software.svg",
            title: "Computer Science/IT",
            
          },
          {
            image: cardimage1,
            title: "Mechanical",
            
          },
          {
            image: cardimage2,
            title: "Management",
            
          },
          {
            image: cardimage3,
            title: "Electrical",
            
          },
          {
            image: cardimage4,
            title: "Chemical",
            
          },
          {
            image: cardimage5,
            title: "Aeronautical",
            
          },
          {
            image: "https://d2zxo3dbbqu73w.cloudfront.net/fwasset-live/39f7eef1/images/home-page/it_software.svg",
            title: "Computer Science/IT",
             
          },
          {
            image: cardimage6,
            title: "Marine",
            
          },
          {
            image: cardimage7,
            title: "Textile",
            
          },
          {
            image: cardimage8,
            title: "Petroleum",
            
          },
          
          {
            image: cardimage9,
            title: "Biotechnology",
            
          },
          {
            image: cardimage11,
            title: "Civil",
            
          }

        ];
  return (
    <div className="carousel-carousel">
      {/* <p style={{ color: "black", textAlign: "center", fontWeight:"400;", fontSize: "20px"}}>
        Better skills lead to better opportunities—<strong>never stop learning!</strong>
      </p> */}
      <h3 style={{marginLeft: "20px"}}>Career and Job Categories</h3>
     
      <div className="advertisements-carousel">
        <div className="card-container-carousel">
          {[...data, ...data].map((item, index) => (
            <div key={index} className="custom-card-carousel">
              <img src={item.image} className="card-image-carousel1" alt={item.title} />
              <div className="card-content-carousel">
                <h5 className="card-title-carousel">{item.title}</h5>
                {/* <p className="card-text-carousel">{item.description}</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

  );
};

export default Carousel;

