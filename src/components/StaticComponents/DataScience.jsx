import React from 'react';
import './staticstyles/Aptitude.css'; // Shared styling for course pages

const DataScience = () => {
  return (
    <div className="aptitude-container">
      <h1>Data Science & Analytics Course</h1>

      <section>
        <h2>Duration</h2>
        <p>90 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          This course introduces you to the world of Data Science and Analytics with a focus on essential skills
          like Python programming, Data Cleaning, Visualization, and predictive analysis. Gain practical
          experience with real-world data sets and tools used by data analysts and scientists globally.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>Introduction to data science concepts, lifecycle, and careers</li>
          <li>Python programming for data analysis and automation</li>
          <li>Data collection, cleaning, pre-processing, and manipulation</li>
          <li>Exploratory data analysis (EDA) techniques</li>
          <li>Data visualization with Matplotlib & Seaborn</li>
          <li>Basics of machine learning models</li>
          <li>Mini project with data sets</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>Data Science Fundamentals</li>
          <li>Python Programming Basics</li>
          <li>Statistics</li>
          <li>SQL Database</li>
          <li>Data Cleaning & Manipulation</li>
          <li>Data Visualization (PowerBI, Tableau)</li>
          <li>Machine Learning & Deep Learning</li>
          <li>Artificial Intelligence</li>
          <li>Project Work</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>Junior Data Scientist</li>
          <li>Data Analyst</li>
          <li>Research Analyst</li>
          <li>Business Intelligence Intern</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>Engineering Graduates, Coding Enthusiasts, Aspiring Data Professionals</p>
      </section>

      <section>
        <h2>Certificate</h2>
        <p>NSDC</p>
      </section>
    </div>
  );
};

export default DataScience;
