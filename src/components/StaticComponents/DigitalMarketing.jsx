import React from 'react';
import './staticstyles/Aptitude.css'; // Shared course styles

const DigitalMarketing = () => {
  return (
    <div className="aptitude-container">
      <h1>Digital Marketing Course</h1>

      <section>
        <h2>Duration</h2>
        <p>90 Hours</p>
      </section>

      <section>
        <h2>Overview</h2>
        <p>
          This comprehensive course covers every aspect of Digital Marketing to help you master online
          marketing channels, grow businesses digitally, and increase brand visibility. You'll gain hands-on
          experience in social media marketing, search engine optimization, paid advertising, content
          marketing, and analytics tools used by top digital marketing professionals globally.
        </p>
      </section>

      <section>
        <h2>What Will You Learn</h2>
        <ul className="tips">
          <li>Foundations of Digital Marketing and its key components</li>
          <li>Social media strategy and content creation for Instagram, Facebook, LinkedIn</li>
          <li>SEO techniques to improve website ranking on Google</li>
          <li>Google Ads, YouTube Ads, and Pay-Per-Click (PPC) campaigns</li>
          <li>Website creation using WordPress basics</li>
          <li>Email marketing tools & lead generation techniques</li>
          <li>Google Analytics & campaign performance tracking</li>
          <li>Freelancing & digital marketing career tips</li>
        </ul>
      </section>

      <section>
        <h2>Course Modules</h2>
        <ol className="tips">
          <li>Introduction to Digital Marketing</li>
          <li>Social Media Marketing (Facebook, Instagram, LinkedIn)</li>
          <li>On Page & Off Page SEO Techniques</li>
          <li>Google Ads & Paid Campaigns</li>
          <li>Email Marketing</li>
          <li>Website Creation with WordPress</li>
          <li>Analytics & Reporting</li>
          <li>Freelancing & Career Building</li>
        </ol>
      </section>

      <section>
        <h2>Career After This Course</h2>
        <ul className="tips">
          <li>Digital Marketing Executive</li>
          <li>Social Media Specialist</li>
          <li>SEO Analyst</li>
          <li>Performance Marketing Specialist</li>
          <li>Freelancer / Entrepreneur</li>
        </ul>
      </section>

      <section>
        <h2>Who Should Attend</h2>
        <p>Any Graduate, Entrepreneurs, Freelancers, Marketing Professionals, or Aspiring Digital Marketers</p>
      </section>

      <section>
        <h2>Certificate</h2>
        <p>NSDC</p>
      </section>
    </div>
  );
};

export default DigitalMarketing;
