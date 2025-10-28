import React from 'react';
import './staticstyles/Aptitude.css'; // Uses the correct shared CSS path

const IndustrialAutomation = () => {
  return (
    <div className="aptitude-container">
      <h1>Industrial Automation Course</h1>

      <section>
        <h2>Duration</h2>
        <p>50 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          A practical course covering the basics of Industrial Automation, including PLC, SCADA, and HMI
          systems, commonly used in modern industries for process automation. Learn how to automate
          manufacturing, process control, and monitoring systems.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>Fundamentals of industrial automation and its applications</li>
          <li>PLC architecture, wiring, and software</li>
          <li>Ladder logic programming concepts</li>
          <li>Introduction to SCADA and HMI interfaces</li>
          <li>Automation project simulations</li>
          <li>Troubleshooting techniques for automation systems</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>Automation Industry Overview</li>
          <li>PLC Hardware & Software</li>
          <li>Ladder Logic & Programming</li>
          <li>SCADA & HMI Systems</li>
          <li>Automation Project Simulation</li>
          <li>System Troubleshooting</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>Automation Engineer</li>
          <li>Process Control Technician</li>
          <li>SCADA/PLC Operator</li>
          <li>Industrial Maintenance Technician</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>Electrical, Electronics, Instrumentation Engineers</p>
      </section>
    </div>
  );
};

export default IndustrialAutomation;
