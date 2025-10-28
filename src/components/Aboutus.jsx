import React from 'react';
import './StaticComponents/staticstyles/Aptitude.css'; // Reuse the shared minimalist CSS

const Aboutus = () => {
  return (
       

          <div className="aptitude-container">
              <h1>About - Techlyz</h1>

          
                  <p style={{marginBottom:"20px"}}>
                      <strong>Techlyz.com</strong>India's emerging social enterprise job portal built with a mission to empower Tech Graduates
                      by providing equal access to job opportunities in the technology sector. Our platform is designed to bridge
                      the hiring gap between tech freshers and companies actively seeking skilled professionals.
                  </p>
            

               
                  <h2>Our Initiative</h2>
                  <p style={{marginBottom:"20px"}}>
                      We started Techlyz.com with the vision of helping every tech graduate - regardless of college, location,
                      or background - get the right career opportunities. Many talented graduates struggle to connect with
                      recruiters, while companies face difficulties in finding the right talent - Techlyz is here to solve this problem.
                  </p>
                

               
                  <h2>Our Mission</h2>
                  <p style={{marginBottom:"20px"}}>
                      To emerge as India’s most trusted and comprehensive platform for tech careers and hiring - where every Tech Graduate,
                      from freshers to seasoned professionals, discovers the right opportunity, and every organization connects with talent
                      that drives innovation and growth. A one-stop destination that bridges ambition and opportunity across every corner of the nation.
                  </p>
                

               
                  <h2>What We Do?</h2>
                  <ul className="tips">
                      <li><strong>Empower Fresh Tech Talent</strong> - We provide a dedicated space for Diploma, Bachelor, and Master’s degree holders in tech to find jobs that match their skills and aspirations.</li>
                      <li><strong>Connect Companies & Candidates</strong> - Employers can post jobs, search for candidates, and hire top talent - all for free.</li>
                      <li><strong>Skill & Career Development</strong> - Our platform offers guidance on resume building, interview preparation, and career growth to help candidates succeed.</li>
                      <li><strong>Cost Effective & Accessible</strong> - We believe opportunities should be available to everyone, so we ensure cost-effective packages for employers and minimal cost access for job seekers.</li>
                  </ul>
                

               
                  <h2>Why Techlyz?</h2>
                  <ul className="tips">
                      <li><strong>A Platform Built for Techies</strong> - Unlike generic job portals, we focus solely on Tech Graduates.</li>
                      <li><strong>Levelling the Playing Field</strong> - We help job seekers from all backgrounds connect with recruiters, not just students from metro cities or top colleges.</li>
                      <li><strong>Smart & Simple Job Search</strong> - A user-friendly experience makes job hunting easier than ever.</li>
                  </ul>
                

               
                  <p style={{marginBottom:"20px"}}>
                      At <strong>Techlyz.com</strong>, we are committed to creating a stronger, more inclusive hiring ecosystem
                      where tech graduates can build successful careers and companies can find the right talent effortlessly.
                  </p>
                  <div className="example">
                      <strong>If you have any suggestions or queries:</strong><br />
                      Write to <a href="mailto:info@techlyz.com">info@techlyz.com</a>
                  </div>
                
          </div>
        
  );
};

export default Aboutus;
