import React from 'react';
import './staticstyles/Aptitude.css'; // Use the same CSS file

const CyberSecurity = () => {
  return (
    <div className="aptitude-container">
      <h1>Cybersecurity Course</h1>

      <section>
        <h2>Duration</h2>
        <p>60 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          This course introduces cybersecurity principles and best practices to help you defend
          against common cyber threats, secure networks, and protect sensitive information. Ideal for
          beginners looking to enter IT security fields.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>Introduction to cybersecurity threats, trends, and careers</li>
          <li>Network security essentials and firewall configurations</li>
          <li>Malware, ransomware, phishing, and social engineering attacks</li>
          <li>Password management and encryption basics</li>
          <li>Best practices for personal and business security</li>
          <li>Hands-on practice with basic cybersecurity tools</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>Cybersecurity Overview</li>
          <li>Threat Identification & Risk Management</li>
          <li>Network Security Fundamentals</li>
          <li>Security Tools & Techniques</li>
          <li>Safe Computing Practices</li>
          <li>Mini Project</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>Cybersecurity Analyst (Entry-Level)</li>
          <li>Network Security Assistant</li>
          <li>IT Security Support Staff</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>IT Professionals, Computer Science Students</p>
      </section>
    </div>
  );
};

export default CyberSecurity;
