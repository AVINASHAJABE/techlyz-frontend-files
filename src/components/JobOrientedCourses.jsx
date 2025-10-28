import React from 'react';
import './styles/JobOrientedCourses.css';
import courseIcon from '../assets/installing.png';
import photo1 from '../assets/courses/AutoCad.svg.png';
import photo2 from '../assets/courses/Cyber_Security.jpeg';
import photo3 from '../assets/courses/Data_Science.jpg';
import photo4 from '../assets/courses/Digital_Marketing.jpg';
import photo5 from '../assets/courses/JAVA.jpg';
import photo6 from '../assets/courses/PLC_Programming.jpeg';
import photo7 from '../assets/courses/SAP.png';
import photo8 from '../assets/courses/industrial.jpg';
import { useNavigate } from 'react-router-dom';

const courses = [
  {
    title: "Auto Cad",
    photo: photo1
  },
  {
    title: "Cyber Security",
    photo: photo2
  },
  {
    title: "Data Science",
    photo: photo3
  },
  {
    title: "Digital Marketing",
    photo: photo4
  },
  {
    title: "JAVA",
    photo: photo5
  },
  {
    title: "PLC Programming",
    photo: photo6
  },
  {
    title: "SAP",
    photo: photo7
  },
  {
    title: "Industrial Automation",
    photo: photo8
  }
];

const JobOrientedCourses = () => {

  const navigate = useNavigate()
  return (
    <section className="featured-courses">
      <h3 style={{textAlign:"left", margin:"0px", marginBottom: "20px"}}>Job Oriented Courses</h3>
      <div className="course-list">
        {courses.map((course, index) => (
          <div
          key={index} 
          className="course-card"
          onClick={()=>{
            navigate('/courses',{
              state:{
                course: course.title.toLowerCase().replace(/\s+/g, '-')
              }
            });
          }}
          style={{cursor:"pointer"}}
          >
            <img className="course-icon" src={course.photo} alt="Course Icon" />
            <h4>{course.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JobOrientedCourses;
