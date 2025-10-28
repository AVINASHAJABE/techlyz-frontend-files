import React from 'react';
import './staticstyles/Aptitude.css'; // Reuse the shared styling

const Careerguidance4 = () => {
  return (
    <div className="aptitude-container">
      <h1>Understanding IT & Computer Science: More Than Just Coding</h1>

      <section>
        <p>IT & CS are not just about programming. There are various career paths such as cybersecurity, data analytics, and UI/UX design.</p>
      </section>

      <section>
        <h2>What Do You Learn in IT & CS?</h2>
        <ul className="tips">
          <li><strong>Networking & Cybersecurity</strong> – Protecting systems from threats</li>
          <li><strong>Database Management</strong> – Handling large datasets</li>
          <li><strong>Cloud Computing</strong> – Managing online storage & computing power</li>
          <li><strong>Artificial Intelligence & Machine Learning</strong> – Creating smart applications</li>
          <li><strong>UI/UX Design</strong> – Enhancing user experience</li>
          <li><strong>IT Support & System Administration</strong> – Managing networks & troubleshooting</li>
        </ul>
      </section>

      <section>
        <h2>IT & CS Career Paths That Don’t Require Coding:</h2>
        <div className="table-responsive">

        <table>
          <thead>
            <tr>
              <th>Job Role</th>
              <th>Key Responsibilities</th>
              <th>Average Salary (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>UI/UX Designer</td>
              <td>Designing user-friendly apps & websites</td>
              <td>₹5–12 LPA</td>
            </tr>
            <tr>
              <td>Cybersecurity Analyst</td>
              <td>Protecting systems from hackers</td>
              <td>₹6–15 LPA</td>
            </tr>
            <tr>
              <td>Cloud Administrator</td>
              <td>Managing cloud-based infrastructure</td>
              <td>₹6–18 LPA</td>
            </tr>
            <tr>
              <td>IT Support Specialist</td>
              <td>Troubleshooting IT issues</td>
              <td>₹4–8 LPA</td>
            </tr>
            <tr>
              <td>Data Analyst</td>
              <td>Analyzing trends from large datasets</td>
              <td>₹5–10 LPA</td>
            </tr>
            <tr>
              <td>Product Manager</td>
              <td>Managing software development processes</td>
              <td>₹10–30 LPA</td>
            </tr>
          </tbody>
        </table>
        </div>
      </section>

      <section>
        <h2>How to Choose the Right Career Path?</h2>
        <ul className="tips">
          <li><strong>Cybersecurity & System Admin</strong> – If you enjoy problem-solving</li>
          <li><strong>UI/UX Design</strong> – If you’re creative</li>
          <li><strong>Data Analytics</strong> – If you love working with data</li>
          <li><strong>Product Management</strong> – If you prefer managing projects</li>
          <li><strong>Cloud Computing & IT Support</strong> – If you like networking & hardware</li>
        </ul>
      </section>

      <section>
        <h2>Job Market & Demand for Non-Coding IT/CS Roles</h2>
        <ul className="tips">
          <li><strong>Cybersecurity</strong> – 3.5 million unfilled jobs globally</li>
          <li><strong>Cloud Computing</strong> – 25% annual job growth in India</li>
          <li><strong>Data Analytics</strong> – 11 million jobs in India by 2026</li>
          <li><strong>UI/UX Design</strong> – 50% job growth in tech startups</li>
        </ul>
        <p>Companies like <strong>TCS, Infosys, Accenture, Google, and Amazon</strong> are hiring for these roles!</p>
      </section>

      <section>
        <h2>Final Verdict: IT & CS is NOT Just About Coding!</h2>
        <ul className="tips">
          <li>Multiple career options exist beyond software development</li>
          <li>Growing demand for IT professionals in various fields</li>
          <li>Competitive salaries even in non-coding tech jobs</li>
          <li>Opportunities in networking, cybersecurity, cloud, UI/UX, and more</li>
        </ul>
        <p>
          If you love technology but don’t enjoy coding, don’t worry! There are plenty of IT & CS career paths to explore.
        </p>
      </section>
    </div>
  );
};

export default Careerguidance4;
