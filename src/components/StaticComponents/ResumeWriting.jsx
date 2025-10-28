import React from 'react';
import './staticstyles/Aptitude.css'; // Reuse same CSS

const ResumeWriting = () => {
  return (
    <div className="aptitude-container">
      <h1>Resume Writing</h1>

      <section>
        <h2>What is a Resume and Why It's Important</h2>
        <p>
          The purpose of a resume is to provide a summary of your skills, abilities and accomplishments. 
          It is a quick advertisement of who you are. It is a "snapshot" of you with the intent of capturing 
          and emphasizing interests and securing you an interview.
          <br /><br />
          Your resume is a primary tool in your job search; it needs to be carefully written.
        </p>
        <div className="example">
          <strong>Important:</strong> Keep your resume to one or two pages — do not go beyond two pages. 
          Employers want to look at a resume and quickly find the information they need — keep it clear and concise.
        </div>
      </section>

      <section>
        <h2>Essential Resume Sections</h2>

        <div className="example">
          <h3>1. Heading</h3>
          <p>
            The heading is always at the center or the left-hand side of the resume. List your name, address, and email. 
            Make it easy for an employer to reach you.
            <br /><strong>Note:</strong> Do not put "CV / Resume / Bio Data" as the heading.
          </p>
          <strong>Example:</strong><br />
          XYZ D'souza<br />
          Flat No. 204, Ostrich Building. St. Peter Road. Andheri (E), Mumbai.<br />
          +91 0000000000 | xyz@gmail.com
        </div>

        <div className="example">
          <h3>2. Career Objective</h3>
          <p>
            Career objective is the most important part of a resume. It describes your motive for the job. 
            Keep it practical, realistic, and aligned with the company’s goals.
            <br /><strong>Note:</strong> Do not copy someone else’s objective.
          </p>
          <strong>Examples:</strong>
          <ul>
            <li>To use my technical skills in the best possible way for achieving the company's goals.</li>
            <li>To enhance my professional skills in a dynamic and stable workplace.</li>
            <li>To gain employment with a company that offers me a consistently positive atmosphere to learn and grow.</li>
            <li>Seeking a position where I can contribute to the growth of the organization while fulfilling my career objectives.</li>
          </ul>
        </div>

        <div className="example">
          <h3>3. Education Details</h3>
          <p>List your educational background from the most recent in a tabular format:</p>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Qualification</th>
                  <th>Institute</th>
                  <th>Board/University</th>
                  <th>Year</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>B.E. IT</td>
                  <td>ABC College</td>
                  <td>Mumbai</td>
                  <td>2024</td>
                  <td>75%</td>
                </tr>
                <tr>
                  <td>Diploma in IT</td>
                  <td>XYZ College</td>
                  <td>State Board</td>
                  <td>2021</td>
                  <td>75%</td>
                </tr>
                <tr>
                  <td>HSC / 12th</td>
                  <td>VVPM</td>
                  <td>State Board</td>
                  <td>2019</td>
                  <td>75%</td>
                </tr>
                <tr>
                  <td>SSC / 10th</td>
                  <td>VVPM</td>
                  <td>State Board</td>
                  <td>2017</td>
                  <td>75%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>



        <div className="example">
          <h3>4. Academic Project Details</h3>
          <p>
            Provide a brief summary of your academic project:
          </p>
          <ul>
            <li><strong>Project Name:</strong> [Your project name]</li>
            <li><strong>Duration:</strong> [Start date - End date]</li>
            <li><strong>Organization:</strong> [College/Company]</li>
            <li><strong>Team Size:</strong> [Number]</li>
            <li><strong>Description:</strong> Short and clear</li>
            <li><strong>Role:</strong> Your exact contribution</li>
            <li><strong>Tools & Technology:</strong> [List]</li>
            <li><strong>Operating System:</strong> [OS]</li>
          </ul>
        </div>

        <div className="example">
          <h3>5. Achievements / Awards</h3>
          <p>
            List 1 to 5 achievements relevant to the role you're applying for.
            <br /><strong>Note:</strong> Don’t include classroom ranks like “1st in class”.
          </p>
        </div>

        <div className="example">
          <h3>6. Personal Details</h3>
          <ul>
            <li>Date of Birth: [DD/MM/YYYY]</li>
            <li>Gender: [Your gender]</li>
            <li>Marital Status: [Single/Married]</li>
            <li>Languages Known: [List]</li>
            <li>Hobbies: [Genuine interests]</li>
          </ul>
          <strong>Note:</strong> Be prepared to answer questions related to hobbies.
        </div>

        <div className="example">
          <h3>7. Declaration</h3>
          <p>I hereby declare that the above mentioned information is true to the best of my knowledge.</p>
        </div>
      </section>

      <section>
        <h2>Important Notes</h2>
        <ul className="tips">
          <li>Don't make your resume too long.</li>
          <li>Always perform a spell check and grammar check.</li>
          <li>Use simple English—avoid jargon.</li>
          <li>Never use more than 2 fonts or decorative fonts.</li>
        </ul>
      </section>
    </div>
  );
};

export default ResumeWriting;
