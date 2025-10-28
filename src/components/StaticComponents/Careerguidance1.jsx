import React from 'react';
import './staticstyles/Aptitude.css'; // Reusing the same CSS for visual consistency

const Careerguidance1 = () => {
  return (
    <div className="aptitude-container">
      <h1>Career Options in Mechanical Engineering</h1>

      <section>
        <h2>1. Overview: What is Mechanical Engineering?</h2>
        <p>
          Mechanical Engineering is the branch of engineering that focuses on the design, development, and manufacturing 
          of machines, engines, tools, and mechanical systems.
        </p>
        <p>
          It plays a crucial role in industries like automotive, aerospace, robotics, renewable energy, and manufacturing.
        </p>
        <p>
          With the rise of automation, AI, and Industry 4.0, mechanical engineering is evolving to include technologies 
          like robotics, 3D printing, mechatronics, and sustainable energy solutions.
        </p>
      </section>

      <section>
        <h2>2. What Do You Learn in Mechanical Engineering?</h2>
        <p>A B.E./B.Tech in Mechanical Engineering provides a strong foundation in physics, mathematics, and material science.</p>
        <ul className="tips">
          <li><strong>Engineering Mechanics</strong> - Understanding forces, motion, and materials</li>
          <li><strong>Thermodynamics</strong> - Study of heat, energy, and power generation</li>
          <li><strong>Fluid Mechanics</strong> - Analysis of liquid and gas flow in machines</li>
          <li><strong>Manufacturing Technology</strong> - Techniques for production and assembly</li>
          <li><strong>CAD</strong> - Using software like AutoCAD, SolidWorks, and CATIA</li>
          <li><strong>Robotics & Automation</strong> - Basics of AI-driven manufacturing and robotics</li>
        </ul>
      </section>

      <section>
        <h2>3. Who Can Choose Mechanical Engineering?</h2>
        <ul className="tips">
          <li>Enjoy physics & mathematics</li>
          <li>Like building & designing machines</li>
          <li>Have problem-solving skills</li>
          <li>Prefer practical, hands-on work</li>
        </ul>
        <p><strong>Eligibility Criteria:</strong></p>
        <ul className="tips">
          <li>After 10th: Opt for Science Stream (PCM)</li>
          <li>After 12th: Must have PCM and qualify for engineering entrance exams</li>
        </ul>
      </section>

      <section>
        <h2>4. Further Education Options</h2>
        <table>
          <thead>
            <tr>
              <th>Higher Education Option</th>
              <th>Specialization</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>M.Tech / MS</td>
              <td>Robotics, Aerospace, CAD/CAM, AI & ML</td>
            </tr>
            <tr>
              <td>MBA</td>
              <td>Operations, Industrial Management, Supply Chain</td>
            </tr>
            <tr>
              <td>Automotive Engineering</td>
              <td>Electric Vehicles (EVs), Car Design</td>
            </tr>
            <tr>
              <td>Renewable Energy</td>
              <td>Solar, Wind, Hydrogen Power</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>5. Jobs for Freshers</h2>
        <table>
          <thead>
            <tr>
              <th>Job Role</th>
              <th>Salary (INR LPA)</th>
              <th>Key Skills</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Design Engineer</td>
              <td>₹4-6 LPA</td>
              <td>AutoCAD, SolidWorks, CATIA</td>
            </tr>
            <tr>
              <td>Production Engineer</td>
              <td>₹4-7 LPA</td>
              <td>Lean Manufacturing, Quality Control</td>
            </tr>
            <tr>
              <td>Automotive Engineer</td>
              <td>₹5-8 LPA</td>
              <td>Vehicle Dynamics, EV Design</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>6. Advanced Job Roles</h2>
        <ul className="tips">
          <li><strong>Mid-Level (5-10 years experience)</strong></li>
          <ul>
            <li>Senior Design Engineer - ₹8-12 LPA</li>
            <li>Robotics Engineer - ₹10-16 LPA</li>
            <li>Aerospace Engineer - ₹12-20 LPA</li>
          </ul>
          <li><strong>Senior Leadership (10+ years experience)</strong></li>
          <ul>
            <li>Plant Manager - ₹15-30 LPA</li>
            <li>R&D Director - ₹20-40 LPA</li>
            <li>CTO - ₹30-50 LPA</li>
          </ul>
        </ul>
      </section>
    </div>
  );
};

export default Careerguidance1;
