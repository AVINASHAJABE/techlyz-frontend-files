import React from 'react';
import './staticstyles/Aptitude.css'; // Shared course styling

const JavaFullStack = () => {
  return (
    <div className="aptitude-container">
      <h1>Java Full Stack Developer Course</h1>

      <section>
        <h2>Duration</h2>
        <p>80 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          Jumpstart your career in software development with this full stack course, covering front-end and
          back-end technologies using Java. Learn web development basics, database integration, and simple
          project development.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>Core Java programming concepts</li>
          <li>HTML, CSS & JavaScript for front-end development</li>
          <li>Java Database Connectivity (JDBC) and MySQL</li>
          <li>Introduction to popular frameworks (Spring Boot basics)</li>
          <li>REST API development overview</li>
          <li>Mini web development project</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>Java Programming Essentials</li>
          <li>Front-End Development (HTML, CSS, JS)</li>
          <li>JDBC & Database Integration</li>
          <li>Basic Java Frameworks (Spring Boot Introduction)</li>
          <li>Web Application Project Development</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>Java Developer (Entry-Level)</li>
          <li>Full Stack Developer Intern</li>
          <li>Web Application Developer</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>IT / Computer Science Graduates, Aspiring Developers</p>
      </section>

      <section>
        <h2>Certificate</h2>
        <p>NSDC</p>
      </section>
    </div>
  );
};

export default JavaFullStack;
