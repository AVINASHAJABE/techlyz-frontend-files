import React from 'react';
import './staticstyles/Aptitude.css'; // Shared styling

const PLCProgramming = () => {
  return (
    <div className="aptitude-container">
      <h1>PLC Programming & Applications Course</h1>

      <section>
        <h2>Duration</h2>
        <p>55 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          Master PLC programming from scratch, focusing on industrial control systems. Learn practical
          programming skills using ladder diagrams, logic functions, and simulation tools to design, build, and
          troubleshoot automation projects.
        </p>
      </section>
      
      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>PLC types, components, and applications in industries</li>
          <li>Wiring diagrams and electrical basics for PLCs</li>
          <li>Ladder Logic and function block programming</li>
          <li>Timer, counter, and sequence programming</li>
          <li>Simulation software for PLC programming</li>
          <li>Hands-on programming mini projects</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>PLC Introduction & Architecture</li>
          <li>Wiring & Electrical Basics</li>
          <li>Ladder Logic Programming</li>
          <li>Advanced PLC Functions</li>
          <li>Troubleshooting & Maintenance</li>
          <li>Mini Project</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>PLC Programmer</li>
          <li>Automation Technician</li>
          <li>Industrial Controls Engineer</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>Automation Engineers, Industrial Technicians, Electrical/Mechanical Engineers</p>
      </section>
    </div>
  );
};

export default PLCProgramming;
