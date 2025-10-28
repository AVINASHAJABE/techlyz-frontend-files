import React from 'react';
import './staticstyles/Aptitude.css'; // Reuse global minimal styles

const JoinUseNow = () => {
  return (

    <section>


    <div className="aptitude-container" >
      <h1>Join Us – Be a Part of Techlyz</h1>

      <section>
        <p>
          At <strong>Techlyz</strong>, we believe in innovation, collaboration, and growth. Every team member brings a unique perspective, 
          and we value individual contributions that help us shape the future of tech recruitment.
        </p>
        <p>
          We foster an environment where our people take ownership, make impactful decisions, and grow both professionally and personally. 
          If you're passionate about making a difference in the tech hiring ecosystem, we'd love to hear from you!
        </p>
      </section>

      <section>
        <h2>Why Join Techlyz?</h2>
        <ul className="tips">
          <li>A dynamic, fast-growing tech-driven platform</li>
          <li>An open and collaborative work culture</li>
          <li>Opportunities to learn, innovate, and lead</li>
          <li>The chance to make an impact on tech careers</li>
        </ul>
      </section>

      <section>
        <div className="example">
          <strong>Want to be a part of our journey?</strong><br />
          Write to us at <a href="mailto:career@techlyz.com">career@techlyz.com</a>
        </div>
      </section>
    </div>
    </section>
  );
};

export default JoinUseNow;
