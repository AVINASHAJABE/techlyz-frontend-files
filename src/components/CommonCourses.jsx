import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import AutoCad from './StaticComponents/AutoCad';
import CyberSecurity from './StaticComponents/CyberSec';
import DataScienceAnalytics from './StaticComponents/DataScience';
import JavaFullStack from './StaticComponents/JAVA';
import PLCProgramming from './StaticComponents/PAC';
import SAP from './StaticComponents/SAP';
import IndustrialAutomation from './StaticComponents/Industrial';
import DigitalMarketing from './StaticComponents/DigitalMarketing';
import ContactFormCourses from './ContactFormCourses';
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const courseComponents = {
  'auto-cad': AutoCad,
  'cyber-security': CyberSecurity,
  'data-science': DataScienceAnalytics,
  'java': JavaFullStack,
  'plc-programming': PLCProgramming,
  'sap': SAP,
  'industrial-automation': IndustrialAutomation,
  'digital-marketing': DigitalMarketing,
};

const CommonCourses = () => {
  const location = useLocation();
  const courseSlug = location.state?.course;
  const CourseComponent = courseComponents[courseSlug];

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    website: '',
    subject: '',
    message: '',
    city:'',
    district:'',
    state:'',
    mode:'',
    course:''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submittedtechLead = await fetch(`${BACKEND_LOCAL_URL}/api/contactus/leadcourses`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        'Content-type': 'application/json'
      }
    });

    const receivedLead = await submittedtechLead.json();
    if (receivedLead) {
      alert("Thanks for submitting. Our team will get back to you soon!");
    }
  };

  if (!CourseComponent) return <p>Course not found or not selected.</p>;

  return (
    <div className='faqwrapper'>
      <div className="faqcontainer">
        <CourseComponent />
      </div>
      <ContactFormCourses
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default CommonCourses;
