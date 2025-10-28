import React from 'react';
import './staticstyles/Aptitude.css';

const SkillDevelopment = () => {
  return (
    <div className="aptitude-container">
      <h1>Unlocking Potential Through Skill Development</h1>

      <section>
        <p>
          At <strong>Techlyz.com</strong>, we believe that meaningful employment starts with meaningful skills.
        </p>
        <p>
          That’s why we go beyond job listings—empowering students, fresh graduates, and job seekers with practical, industry-aligned training that bridges the gap between education and employability.
        </p>
      </section>

      <section>
        <h2>Our Impact So Far</h2>
        <p>
          Over the years, we’ve engaged with <strong>10,000+ students</strong> across multiple states through impactful seminars, workshops, and training programs—guiding them toward brighter careers and real-world readiness.
        </p>
      </section>

      <section>
        <h2>What We Offer</h2>
        <ul className="tips">
          <li>Technical Skill Guidance aligned with evolving industry demands</li>
          <li>Soft Skills Training including communication, collaboration & workplace etiquette</li>
          <li>Interview Preparation and resume-building sessions</li>
          <li>Mentorship by Industry Experts bringing current, hands-on perspectives</li>
          <li>Personalized Learning Paths powered by our platform’s smart recommendations</li>
        </ul>
      </section>

      <section>
        <h2>Partnering for Broader Reach</h2>
        <p>
          We collaborate with <strong>colleges, training institutes, and grassroots NGOs</strong>, especially those working with underserved youth, to extend access to quality skill development.
        </p>
        <p>
          Together, we can build a future where every tech graduate—regardless of background—has the skills, confidence, and guidance to thrive.
        </p>
      </section>

      <section>
        <h3>For more details, email us at <a href="mailto:operations@techlyz.com">operations@techlyz.com</a></h3>
      </section>
    </div>
  );
};

export default SkillDevelopment;
