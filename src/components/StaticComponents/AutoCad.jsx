import React from 'react';
import './staticstyles/Aptitude.css';
const AutoCad = () => {
  return (
    <div className="aptitude-container">
      <h1>AutoCAD Course</h1>

      <section>
        <h2>Duration</h2>
        <p>45 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          Learn the industry-standard AutoCAD software for creating professional 2D drawings and designs.
          This course helps you master drafting techniques for mechanical, civil, electrical, and architectural
          projects through hands-on practice.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>AutoCAD interface navigation & basic drawing tools</li>
          <li>Advanced drafting techniques and commands</li>
          <li>Dimensioning, annotations, and scaling</li>
          <li>Working with layers and object properties</li>
          <li>Sheet layout and printing setups</li>
          <li>Practical projects like floor plans and machine parts</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>AutoCAD Interface & Tools</li>
          <li>Basic Drawing & Editing</li>
          <li>Advanced Drafting Techniques</li>
          <li>Dimensioning & Annotations</li>
          <li>Sheet Layouts & Printing</li>
          <li>Practical Projects</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>AutoCAD Drafter</li>
          <li>Design Engineer</li>
          <li>CAD Technician</li>
          <li>Structural/Mechanical Draftsman</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>
          Civil, Mechanical, Electrical Engineers, Architects, and Design Enthusiasts.
        </p>
      </section>
    </div>
  );
};

export default AutoCad;