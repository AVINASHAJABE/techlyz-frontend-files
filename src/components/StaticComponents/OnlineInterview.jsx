import React from 'react';
import './staticstyles/Aptitude.css';// Reuse the same minimalist CSS

const OnlineInterview = () => {
  return (
    <div className="aptitude-container">
      <h1>Online Interview</h1>

      <section>
        <h2>Before the Interview: Be Prepared</h2>

        <h2>1. Check Your Tech Setup</h2>
        <ul className="tips">
          <li>Ensure a stable internet connection. A wired connection is more reliable than Wi-Fi.</li>
          <li>Use a laptop or desktop instead of a mobile phone for better control.</li>
          <li>Test your webcam and microphone before the interview.</li>
        </ul>

        <h2>2. Set Up Your Environment</h2>
        <ul className="tips">
          <li>Choose a quiet, well-lit space with a neutral background.</li>
          <li>Avoid distractions – inform your family or roommates in advance.</li>
          <li>Keep a notepad, pen, and a copy of your resume nearby.</li>
        </ul>

        <h2>3. Install and Test Video Platforms</h2>
        <ul className="tips">
          <li>Most companies use Zoom, Teams, Google Meet, or Webex.</li>
          <li>Download and test the required software at least a day before.</li>
          <li>Use headphones to improve audio quality and reduce noise.</li>
        </ul>
        <div className="example">
          <strong>Professional Tip:</strong> Dress as if it’s an in-person interview. Avoid bright colors or distracting patterns.
        </div>

        <h2>4. Prepare for Technical Glitches</h2>
        <ul className="tips">
          <li>If disconnected, stay calm and try to reconnect immediately.</li>
          <li>Have a backup plan like a hotspot or second device.</li>
          <li>If needed, email the interviewer to reschedule.</li>
        </ul>
      </section>

      <section>
        <h2>During the Interview: Make a Strong Impression</h2>
        <ul className="tips">
          <li><strong>Join on Time:</strong> Log in 5–10 mins early. Greet professionally and stay positive.</li>
          <li><strong>Maintain Eye Contact:</strong> Look at the webcam while speaking. Smile and use natural gestures.</li>
          <li><strong>Speak Clearly and Listen Actively:</strong> Avoid fast speech or mumbling. Pause if there's lag.</li>
          <li><strong>Be Ready for Screen Share:</strong> Keep relevant files open (resume, project, etc.) for quick access.</li>
          <li><strong>Answer Thoughtfully:</strong> Keep responses structured. Take a brief pause if needed before replying.</li>
          <li><strong>Ask Questions:</strong> Show interest in the role and the company.</li>
        </ul>

        <div className="example">
          <strong>Good Questions to Ask:</strong><br />
          • What are the expectations for this role in the first three months?<br />
          • What challenges does the team currently face?<br />
          • What technologies or tools do you primarily use?
        </div>
      </section>

      <section>
        <h2>After the Interview: Follow-Up</h2>
        <p>Send a thank-you email within 24 hours. Express gratitude and briefly mention something specific from the conversation.</p>

        <div className="example">
          <strong>Example Email:</strong><br /><br />
          Dear [Interviewer's Name],<br /><br />
          Thank you for taking the time to speak with me today. I enjoyed learning more about <em>[Company Name]</em> and the <em>[Job Role]</em>. I am excited about the opportunity and look forward to the next steps. Please let me know if you need any additional information.
          <br /><br />
          Best regards,<br />
          [Your Name]
        </div>
      </section>
    </div>
  );
};

export default OnlineInterview;
