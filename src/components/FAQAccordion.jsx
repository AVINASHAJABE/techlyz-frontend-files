import React, { useState } from 'react';
import './styles/FAQAccordion.css'
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const [formData, setFormData] = useState({
      name: '',
      mobile: '',
      email: '',
      website: '',
      subject: '',
      message: ''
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
      
      
  
      const submittedtechLead = await fetch (`${BACKEND_LOCAL_URL}/api/contactus/leadtech`,{
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
            'Content-type': 'application/json'
        }
    })
      console.log(formData);
      // alert('Yo');
  
      const receivedLead = await submittedtechLead.json();
      console.log(receivedLead);
      if(receivedLead){
        alert("Thanks you for submitting. Our team will get back to you soon!")
      }
      
    };

  const faqs = [
    {
      question: "What is the best way to start a career in tech without a CS degree?",
      answer: "Learn coding through online platforms, build projects, contribute to open-source, and get certified in trending tech like web or data science."
    },
    {
      question: "Which programming language should I learn?",
      answer: "Start with Python — it's beginner-friendly, widely used in automation, AI, and web development."
    },
    {
      question: "How important is DSA (Data Structures & Algorithms) in tech jobs?",
      answer: "DSA is essential for cracking interviews at product-based companies and strengthens your problem-solving ability."
    },
    {
      question: "What's the difference between front-end and back-end development?",
      answer: "Front-end handles how a site looks (HTML, CSS, JS); back-end manages server logic and databases (Node.js, Django, etc.)."
    },
    {
      question: "What is an API and how is it useful?",
      answer: "An API allows apps to communicate — like a weather app fetching real-time data from a server."
    },
    {
      question: "How do I improve my coding skills daily?",
      answer: "Practice on platforms like LeetCode, HackerRank, and build small projects to learn by doing."
    },
    {
      question: "What is DevOps and why is it important?",
      answer: "DevOps bridges development and operations to deliver faster, more stable software using tools like Docker and Jenkins."
    },
    {
      question: "What is CI/CD in software development?",
      answer: "CI/CD automates code integration, testing, and deployment, ensuring frequent and reliable software updates."
    },
    {
      question: "What is the role of a microcontroller in electronics?",
      answer: "Microcontrollers like Arduino are used to automate devices by processing inputs and triggering actions."
    },
    {
      question: "Why are transformers used in electrical systems?",
      answer: "They adjust voltage levels for safe power distribution, reducing energy loss during transmission."
    },
    {
      question: "What is 5G and how is it different from 4G?",
      answer: "5G offers higher speed, ultra-low latency, and supports more devices per square kilometer than 4G."
    },
    {
      question: "What is the role of optical fiber in communication?",
      answer: "Optical fibers transmit data as light, enabling fast, long-distance, high-bandwidth communication."
    },
    {
      question: "What is the difference between RCC and PCC?",
      answer: "RCC (Reinforced Cement Concrete) includes steel reinforcement; PCC (Plain Cement Concrete) does not — used in non-structural work."
    },
    {
      question: "Why is curing important in concrete construction?",
      answer: "Curing maintains moisture, ensuring strength gain and durability of concrete structures."
    },
    {
      question: "What is the purpose of a gearbox in machinery?",
      answer: "Gearboxes control torque and speed to optimize mechanical performance in vehicles and machines."
    },
    {
      question: "What is the difference between a 2-stroke and 4-stroke engine?",
      answer: "A 2-stroke completes a power cycle in 2 movements; a 4-stroke takes 4 — more efficient and cleaner."
    },
    {
      question: "What is fracking in petroleum extraction?",
      answer: "Fracking involves injecting fluid into rocks to release oil/gas — common in shale reservoirs."
    },
    {
      question: "What are upstream and downstream in oil & gas?",
      answer: "Upstream deals with exploration and drilling; downstream involves refining and selling products."
    },
    {
      question: "What is a distillation column used for?",
      answer: "It separates chemical mixtures based on boiling points — widely used in oil refineries."
    },
    {
      question: "Why is heat exchanger important in chemical plants?",
      answer: "Heat exchangers transfer heat between fluids, improving energy efficiency and process control."
    },
    {
      question: "What is the role of a loom in textile production?",
      answer: "A loom weaves threads into fabric — a core machine in textile manufacturing."
    },
    {
      question: "What is GSM in fabric measurement?",
      answer: "GSM (grams per square meter) indicates fabric weight and helps determine quality and application."
    }
  ];

  return (

    <div className="faqwrapper">
      <div className="faq-container">
        
        <div className="faq-accordion">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div
                className={`faq-question ${activeIndex === index ? 'active' : ''}`}
                onClick={() => toggleAnswer(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{activeIndex === index ? '-' : '+'}</span>
              </div>
              <div
                className={`faq-answer ${activeIndex === index ? 'show' : ''}`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="faqadv">
        <div className='Query' style={{ paddingBottom: "0px" }}>Have a question / query or need guidance?</div>
        <p className='Query' style={{ padding: "10px 0px" }}>Ask an Expert!</p>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="mobile">Mobile / Telephone *</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default FAQAccordion;