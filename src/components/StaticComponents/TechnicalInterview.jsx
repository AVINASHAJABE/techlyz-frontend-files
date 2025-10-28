import React from 'react';
import './staticstyles/Aptitude.css'; // Reuse same CSS

const TechnicalInterview = () => {
  return (
    <div className="aptitude-container">
      <h1>Technical Interview</h1>
      <p>
        Technical Interview evaluates your domain knowledge, problem-solving skills, and ability to apply theoretical concepts to real-world scenarios. The focus varies based on your engineering stream - whether it's IT, Mechanical, Electrical, Electronics & Telecommunication, or Civil Engineering.
      </p>

      <section>
        <h2>1. IT & Computer Science Engineering</h2>
        <p>
          <strong>Core Topics:</strong> Data Structures & Algorithms, OOP, System Design, Databases, Operating Systems, Networks.<br />
          <strong>Coding Platforms:</strong> LeetCode, HackerRank, CodeForces, GeeksForGeeks.
        </p>
        <div className="example">
          <strong>Example Questions:</strong><br />
          1. DSA: "Find the shortest path in a graph using Dijkstra's algorithm."<br />
          2. System Design: "How would you design a URL shortener like bit.ly?"<br />
          3. SQL: "Write an SQL query to fetch employees earning more than their manager."
        </div>
      </section>

      <section>
        <h2>2. Mechanical Engineering</h2>
        <p>
          <strong>Core Topics:</strong> Thermodynamics, Fluid Mechanics, Strength of Materials, Machine Design, Manufacturing Processes, CAD/CAM, Heat Transfer.<br />
          <strong>Software Skills:</strong> AutoCAD, SolidWorks, ANSYS, CATIA, MATLAB.
        </p>
        <div className="example">
          <strong>Example Questions:</strong><br />
          1. Thermodynamics: "Explain the laws of thermodynamics with real-life examples."<br />
          2. Strength of Materials: "What is the difference between stress and strain? How do you measure each?"<br />
          3. Manufacturing: "Explain the difference between casting and forging."<br />
          4. Machine Design: "What is fatigue failure? How can it be prevented?"<br /><br />
          <strong>Tip:</strong> Be ready to explain real-world applications like automobile engines, HVAC systems, and CNC machining.
        </div>
      </section>

      <section>
        <h2>3. Electrical Engineering</h2>
        <p>
          <strong>Core Topics:</strong> Circuits, Power Systems, Transformers, Machines, Control Systems, Signal Processing, Renewable Energy.<br />
          <strong>Software Skills:</strong> MATLAB, PSCAD, AutoCAD Electrical, PSpice, ETAP.
        </p>
        <div className="example">
          <strong>Example Questions:</strong><br />
          1. Circuits & Machines: "Explain the working principle of a three-phase induction motor."<br />
          2. Transformers: "Why is a transformer rated in kVA instead of kW?"<br />
          3. Power Systems: "What are the advantages and disadvantages of HVDC transmission?"<br />
          4. Control Systems: "Explain PID controllers and their real-life applications."<br /><br />
          <strong>Tip:</strong> Be prepared to solve circuit problems and explain systems like EVs, smart grids, etc.
        </div>
      </section>

      <section>
        <h2>4. Electronics & Telecommunication Engineering (E&TC)</h2>
        <p>
          <strong>Core Topics:</strong> Analog & Digital Electronics, Microcontrollers, VLSI, Embedded Systems, Communication Networks, IoT, Signal Processing.<br />
          <strong>Software Skills:</strong> MATLAB, LabVIEW, Keil, Proteus, HFSS, Verilog, VHDL.
        </p>
        <div className="example">
          <strong>Example Questions:</strong><br />
          1. Digital Electronics: "What is the difference between combinational and sequential circuits?"<br />
          2. Microcontrollers: "Explain the role of an ADC in microcontrollers."<br />
          3. VLSI: "What is Moore's Law? How is it impacting semiconductor design?"<br />
          4. Communication Networks: "Explain FDMA, TDMA, and CDMA."<br /><br />
          <strong>Tip:</strong> Be ready to discuss 5G, IoT, AI in signal processing, and satellite comms.
        </div>
      </section>

      <section>
        <h2>5. Civil Engineering</h2>
        <p>
          <strong>Core Topics:</strong> Structural, Geotechnical, Fluid Mechanics, Environmental Engineering, Surveying, RCC & Steel Structures.<br />
          <strong>Software Skills:</strong> AutoCAD, STAAD Pro, Revit, SAP2000, ETABS, Primavera.
        </p>
        <div className="example">
          <strong>Example Questions:</strong><br />
          1. Structures: "What are the different types of foundations used in construction?"<br />
          2. Concrete: "What is the difference between OPC and PPC cement?"<br />
          3. Surveying: "How does GPS surveying work? What are its advantages?"<br />
          4. Environment: "What are the key parameters in water quality testing?"<br /><br />
          <strong>Tip:</strong> Be ready to explain construction case studies of bridges, highways, or towers.
        </div>
      </section>

      <section>
        <h2>Common Tips for Cracking Technical Interviews</h2>
        <ul className="tips">
          <li>Revise the fundamentals of your engineering subjects.</li>
          <li>Prepare industry-specific case studies (e.g., power plants, HVAC, etc.).</li>
          <li>Practice software tools relevant to your field.</li>
          <li>Be confident in explaining your final year project.</li>
          <li>Follow industry trends and latest tech in your domain.</li>
        </ul>
      </section>
    </div>
  );
};

export default TechnicalInterview;
