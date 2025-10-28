import React from 'react';
import './staticstyles/Aptitude.css';  // Reusing the same CSS

const PersonalInterview = () => {
  return (
    <div className="aptitude-container">
      <h1>Personal Interview</h1>

      <section>
        <p>
          There is no right or wrong answer – only the right <em>way</em> of answering. 
          Focus more on <strong>not getting rejected</strong> than just getting selected. 
          Interviewers rely on your responses and what's listed in your CV, so be ready to speak about every detail.
        </p>
        <div className="example">
          <strong>Tip:</strong> Research the company before your interview to make a great impression.
        </div>
      </section>

      <section>
        <h2>Interview Etiquette</h2>
        <ul className="tips">
          <li><strong>Listen:</strong> Actively listen to what the interviewer is asking.</li>
          <li><strong>Understand:</strong> Clarify the question if needed before answering.</li>
          <li><strong>Answer:</strong> Be clear and to the point. Avoid being too wordy.</li>
        </ul>
        <p><strong>Note:</strong> Never interrupt the interviewer mid-question. Let them complete it first.</p>
      </section>

      <section>
        <h2>Interviewers Look For</h2>
        <ul className="tips">
          <li>Excellent soft skills</li>
          <li>Functional knowledge</li>
          <li>Industry awareness</li>
          <li>Understanding of corporate culture</li>
          <li>Higher ROI with lower training costs</li>
        </ul>
      </section>

      <section>
        <h2>Practice HR Interview Questions</h2>
        <ul className="tips">
          <li>Tell us about yourself.</li>
          <li>What do you know about our company?</li>
          <li>Why have you applied for this job?</li>
          <li>What do you look for in a job?</li>
          <li>What are your weaknesses?</li>
          <li>Why should we hire you?</li>
          <li>Where do you see yourself in five years?</li>
          <li>Do you have any questions for us?</li>
        </ul>
      </section>

      <section>
        <h2>Important Notes</h2>
        <ul className="tips">
          <li>Your appearance should reflect your seriousness about the interview.</li>
          <li>Don't mention weaknesses that directly affect the job.</li>
          <li>Avoid arguments during the interview.</li>
          <li>Address the interviewer as Sir/Ma’am.</li>
          <li>Don’t be over-aggressive.</li>
        </ul>
      </section>

      <section>
        <h2>Most Common Interview Question</h2>
        <p><strong>Q:</strong> Tell me about yourself</p>
        <p>This question helps break the ice and starts the conversation. Your response will often guide the next questions, so prepare this well.</p>
        <div className="example">
          <strong>Example Answer:</strong><br />
          Thank you for giving me this opportunity. I am XYZ from Mumbai. I was born in Delhi and brought up in Mumbai. 
          There are four members in my family: my father, mother, sister, and me. My father is a farmer, my mother is a homemaker, and my sister is a school student.
          <br /><br />
          I completed my engineering in Electrical from [College Name], under [University]. 
          I did schooling at [School Name], Mumbai. I’ve worked on a project titled [Project Title] with a team of 3, where I was involved from planning to execution.
          <br /><br />
          I am self-motivated and adaptable. This role demands skills such as [Skills], and I possess them. 
          I am confident that, if given the opportunity, I will be your best return on investment.
        </div>
      </section>
    </div>
  );
};

export default PersonalInterview;
