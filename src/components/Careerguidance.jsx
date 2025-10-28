import React from 'react'
import './styles/Careerguidance.css'
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Careerguidance = () => {

  const navigate = useNavigate();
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
        
        title: "Is Datascience a good career option ?",
        navigate: "careerguidance2"
         
      },
      {
      
        title: "Job oportunities after civil engineering",
        navigate: "careerguidance3"
      },
      {
        
        title: "Career options in Mechanical Engineering",
        navigate: "careerguidance1"
      },
      {
        
        title: "Is IT or CS only about coding",
        navigate: "careerguidance4"
      },
      
      {
       
        title: "Marine Engineer A High-paying career on the seas",
        navigate: "careerguidance5"
      }
  
    ];

  return (
    <div className='career-guidance'>
     <div className="scroll-carousel">
        <h3 style={{ textAlign: "left", marginLeft: "30px", backgroundColor: "" }}>Career Guidance</h3>
        <div className="scroll-btns">
          <button className="scroll-btn1" onClick={() => scrollLeft(scrollRef)}>&#9668;</button>
          <button className="scroll-btn1" onClick={() => scrollRight(scrollRef)}>&#9654;</button>          
        </div>
      </div>
     <div className="carousel-carousel" ref={scrollRef}>
     <div className="card-container-carousel1"  >
          {[...data, ...data].map((item, index) => (
              <div key={index} className="custom-card-careerguidance">
                 <div className="image-temp"></div>

                <div className="card-content-carousel" onClick={(e) => { 
                  e.preventDefault();
                  navigate(item.navigate)
                }} >
                  <p className="title description">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  )
}

export default Careerguidance