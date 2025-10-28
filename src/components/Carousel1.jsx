import React from "react";
import "./styles/Carousel1.css";
import cardimage1 from '../assets/hiringlogos/AAtral 1.png';
import cardimage2 from '../assets/hiringlogos/accupack 1.png';
import cardimage3 from '../assets/hiringlogos/Tritorc 1.png';
// import cardimage5 from '../assets/hiringlogos/Ambertronics 1.png';
import cardimage6 from '../assets/hiringlogos/Galaxy 1.png';
import cardimage7 from '../assets/hiringlogos/goMechanic 1.png';
import cardimage8 from '../assets/hiringlogos/Matrix 1.png';
import cardimage9 from '../assets/hiringlogos/Mosil 1.png';
import cardimage10 from '../assets/hiringlogos/Pricol 1.png';
import cardimage4 from '../assets/hiringlogos/Shawman 1.png';
import cardimage11 from '../assets/hiringlogos/Symec Engineers 1.png';
import { useRef } from "react";


const Carousel1 = () => {

   const scrollRef = useRef(null);

   const scrollLeft = (ref) => {
    if (ref.current) {
      console.log("Scrolling Left");
      ref.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = (ref) => {
    if (ref.current) {
      console.log("Scrolling Right");
      ref.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const data = [
    {
      image: cardimage11,
      title: "Computer Science",
       
    },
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
      image: cardimage10,
      title: "Automobile",
      
    },
    {
      image: cardimage9,
      title: "Biotechnology",
      
    },
    
    {
      image: "https://d2zxo3dbbqu73w.cloudfront.net/fwasset-live/39f7eef1/images/home-page/it_software.svg",
      title: "Computer Science",
      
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
      image: cardimage10,
      title: "Automobile",
      
    },
    {
      image: cardimage9,
      title: "Biotechnology",
      
    },
    

  ];
  
  return (
    
    <div className="carousel">
      <div className="scroll-carousel">
        <h3 style={{ textAlign: "left", marginLeft: "30px", backgroundColor: "" }}>Hiring companies</h3>
        <div className="scroll-btns">
          <button className="scroll-btn1" onClick={() => scrollLeft(scrollRef)}>&#9668;</button>
          <button className="scroll-btn1" onClick={() => scrollRight(scrollRef)}>&#9654;</button>          
        </div>
      </div>
      <div className="carousel-carousel" ref={scrollRef}>
      <div className="card-container-carousel1"  >
            {[...data, ...data].map((item, index) => (
              <div key={index} className="custom-card-carousel1">
                <img src={item.image} className="card-image-carousel" alt={item.title} />
                <div className="card-content-carousel">
                  {/* <h5 className="card-title-carousel">{item.title}</h5> */}
                  {/* <p className="card-text-carousel">{item.description}</p> */}
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default Carousel1;

