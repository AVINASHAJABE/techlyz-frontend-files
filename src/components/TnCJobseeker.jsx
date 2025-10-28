import React from 'react';
import './StaticComponents/staticstyles/Aptitude.css';

const TermsAndConditionsJob = () => {
  return (
    <div className="aptitude-container">
      <h1>Terms & Conditions for Job Seekers</h1>

      <section>
        <h2>1. Purpose of the Job Portal</h2>
        <p>
          techlyz.com (hereafter Techlyz) is designed to bridge the gap between Technical Graduates and employers. It facilitates job applications but does not guarantee employment.
        </p>
      </section>

      <section>
        <h2>2. User Registration & Account Security</h2>
        <ul className="tips">
          <li>Provide accurate and complete information during registration.</li>
          <li>Maintain the confidentiality of your login credentials.</li>
          <li>Report unauthorized use of your account immediately.</li>
        </ul>
      </section>

      <section>
        <h2>3. Use of Services</h2>
        <ul className="tips">
          <li>Use Techlyz solely for personal job search purposes.</li>
          <li>Do not reproduce, modify, or commercially use site content.</li>
          <li>Conduct your own due diligence before accepting job offers.</li>
        </ul>
      </section>

      <section>
        <h2>4. Job Postings & Employer Interactions</h2>
        <ul className="tips">
          <li>We do not guarantee the legitimacy of job postings.</li>
          <li>Do not share sensitive info unless verified.</li>
          <li>We are not responsible for disputes or transactions between employers and job seekers.</li>
        </ul>
      </section>

      <section>
        <h2>5. Prohibited Activities</h2>
        <ul className="tips">
          <li>No false or misleading information.</li>
          <li>No offensive or illegal content.</li>
          <li>No phishing, spamming, or unauthorized account access.</li>
        </ul>
      </section>

      <section>
        <h2>6. Privacy & Data Protection</h2>
        <p>
          By using Techlyz, you consent to data collection as outlined in our Privacy Policy. We may use your data for marketing, social media, and promotional purposes.
        </p>
      </section>

      <section>
        <h2>7. Intellectual Property Rights</h2>
        <p>
          All content is owned by Techlyz. No copying, modifying, or redistribution allowed without permission.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          Techlyz is not liable for any damages. Maximum liability is limited to INR 5,000.
        </p>
      </section>

      <section>
        <h2>9. Termination & Suspension</h2>
        <p>
          We may terminate or restrict access to any user account at our discretion.
        </p>
      </section>

      <section>
        <h2>10. Refund & Cancellation Policy</h2>
        <ul className="tips">
          <li>Services are non-refundable.</li>
          <li>Duplicate payments must be reported within 7 days.</li>
        </ul>
      </section>

      <section>
        <h2>11. Legal & Arbitration</h2>
        <p>
          All disputes fall under Mumbai jurisdiction and will be handled by an NGO consumer protection advocate through arbitration.
        </p>
      </section>

      <section>
        <h2>12. Copyright & Content Disclaimer</h2>
        <p>
          We do not claim ownership of third-party job content. If any copyrighted material is used unintentionally, we will remove or modify it upon request.
        </p>
      </section>

      <section>
        <h2>13. Job Scraping & Aggregation Notice</h2>
        <p>
          Job listings may be aggregated from public sources. Users should verify job details directly with the employer.
        </p>
      </section>

      <p>
        <strong>By accessing or using Techlyz, you agree to these Terms & Conditions.</strong> Techlyz may update terms without prior notice. Please check regularly.
      </p>
    </div>
  );
};

export default TermsAndConditionsJob;
