import React from 'react';
import '../styles/AboutUs.css'

const TermsConditionsEmployer = () => {
  return (
      <div className="about-uss">

          <div className="terms-addpages-container">
              <div className="terms-addpages-header">
                  <h1 className="terms-addpages-title">Terms & Conditions for Job Seekers</h1>
                  {/* <p className="terms-addpages-subtitle">Please read the following terms carefully before using our services.</p> */}
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">1. Purpose of the Job Portal</h2>
                  <p>Techlyz is designed to bridge the gap between fresh technical graduates and employers. It facilitates job applications but does not guarantee employment.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">2. User Registration & Account Security</h2>
                  <ul className="terms-addpages-list">
                      <li>Provide accurate and complete information during registration.</li>
                      <li>Maintain the confidentiality of your login credentials.</li>
                      <li>Report unauthorized use of your account immediately.</li>
                  </ul>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">3. Use of Services</h2>
                  <ul className="terms-addpages-list">
                      <li>Use Techlyz solely for personal job search purposes.</li>
                      <li>Do not reproduce, modify, or commercially use site content.</li>
                      <li>Conduct your own due diligence before accepting job offers.</li>
                  </ul>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">4. Job Postings & Employer Interactions</h2>
                  <ul className="terms-addpages-list">
                      <li>We do not guarantee the legitimacy of job postings.</li>
                      <li>Do not share sensitive info unless verified.</li>
                      <li>We are not responsible for disputes or transactions between employers and job seekers.</li>
                  </ul>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">5. Prohibited Activities</h2>
                  <ul className="terms-addpages-list">
                      <li>No false or misleading information.</li>
                      <li>No offensive or illegal content.</li>
                      <li>No phishing, spamming, or unauthorized account access.</li>
                  </ul>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">6. Privacy & Data Protection</h2>
                  <p>By using Techlyz, you consent to data collection as outlined in our Privacy Policy. We may use your data for marketing, social media, and promotional purposes.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">7. Intellectual Property Rights</h2>
                  <p>All content is owned by Techlyz. No copying, modifying, or redistribution allowed without permission.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">8. Limitation of Liability</h2>
                  <p>Techlyz is not liable for any damages. Maximum liability is limited to INR 5,000.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">9. Termination & Suspension</h2>
                  <p>We may terminate or restrict access to any user account at our discretion.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">10. Refund & Cancellation Policy</h2>
                  <ul className="terms-addpages-list">
                      <li>Services are non-refundable.</li>
                      <li>Duplicate payments must be reported within 7 days.</li>
                  </ul>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">11. Legal & Arbitration</h2>
                  <p>All disputes fall under Mumbai jurisdiction and will be handled by an NGO consumer protection advocate through arbitration.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">12. Copyright & Content Disclaimer</h2>
                  <p>We do not claim ownership of third-party job content. If any copyrighted material is used unintentionally, we will remove or modify it upon request.</p>
              </div>

              <div className="terms-addpages-section">
                  <h2 className="terms-addpages-section-title">Job Scraping & Aggregation Notice</h2>
                  <p>Job listings may be aggregated from public sources. Users should verify job details directly with the employer.</p>
              </div>

              <div className="terms-addpages-footer">
                  <p>By accessing or using Techlyz, you agree to these Terms & Conditions. Techlyz may update terms without prior notice. Please check regularly.</p>
              </div>
          </div>
      </div>

  );
};

export default TermsConditionsEmployer;