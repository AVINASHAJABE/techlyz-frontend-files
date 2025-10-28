import React, { useState } from 'react';
import '../styles/FAQAccordion.css'

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is Techlyz.com?",
      answer: "Techlyz.com is a job portal made specifically for Tech Graduates from IT and core Engineering fields."
    },
    {
      question: "Who can register on Techlyz.com?",
      answer: "Any Graduate or Diploma holder from a Technical background—like Engineering, BSc IT, BCA, MCA, or Polytechnic—can register. Final-year students are also welcome."
    },
    {
      question: "Is registration free for students?",
      answer: "Yes, Techlyz.com is currently free for all Students and Job Seekers. In the future, we may introduce a small charge (₹199–₹299) for premium or stand-out services—but basic access will remain affordable and student-friendly."
    },
    {
      question: "How do I apply for jobs?",
      answer: "Once you register and log in, you can browse job listings based on your interests and qualifications. Click 'Apply' on any job post to send your application. Make sure your profile and resume are complete for better visibility."
    },
    {
      question: "What types of jobs are available on Techlyz.com?",
      answer: "We list a variety of roles including full-time, internships, remote jobs, and entry-level openings across IT, Mechanical, Electrical, Civil, Electronics, Chemical, and more."
    },
    {
      question: "Will I receive job alerts?",
      answer: "Yes, you can subscribe to email alerts to receive job opportunities that match your profile. Make sure your preferences are updated in your account settings."
    },
    {
      question: "How do I know if a company is genuine?",
      answer: "Since it's an open platform, any company can register and post jobs. While we monitor suspicious activity and remove reported jobs, we strongly advise:\n• Research the company online before interviews.\n• Never pay any fees to employers or consultants.\n• Write us at ‘support@techlyz.com’ if something feels off. Your safety matters, and we’re here to help."
    },
    {
      question: "How can I improve my chances of getting hired?",
      answer: "• Keep your resume and profile updated.\n• Apply regularly to relevant jobs.\n• Use our career guidance and interview preparation tools.\n• Highlight certifications or skills in demand (like coding, CAD, Excel, etc.)."
    },
    {
      question: "Can I apply to jobs from my phone?",
      answer: "Yes! Techlyz.com is mobile-friendly. You can search and apply for jobs directly from your smartphone or tablet."
    },
    {
      question: "Do you offer Career Support?",
      answer: "Yes! We offer career tips, resume help, interview guidance, and curated content to help you build confidence and stand out to employers."
    },
    {
      question: "I forgot my password. What should I do?",
      answer: "Click on 'Forgot Password' on the login page and follow the instructions to reset it. If you still face issues, reach out to our support team."
    },
    {
      question: "I applied but haven’t heard back. What next?",
      answer: "It’s common for companies to take time to respond. Keep applying to more jobs, follow up where possible, and continue improving your profile."
    },
    {
      question: "What is Techlyz.com?",
      answer: "Techlyz.com is a job portal focused on connecting companies with talented tech graduates across IT and core engineering fields. Our platform helps organizations of all sizes—especially MSMEs and startups—hire freshers as well as experienced professionals."
    },
    {
      question: "Who can post jobs on Techlyz.com?",
      answer: "Any registered business, startup, MSME, or corporate can post job opportunities. Whether you’re hiring a fresher, an intern, or an experienced engineer, Techlyz.com is the place to find the right talent."
    },
    {
      question: "Is it free to post jobs?",
      answer: "Yes! Job posting is currently completely free. We want every company—from small local businesses to fast-growing startups—to find capable tech talent without any barriers."
    },
    {
      question: "Will you charge companies in the future?",
      answer: "Right now, it’s free. In the future, we may offer optional premium services (such as promoted listings or advanced filtering tools) at a small fee. However, basic job posting will remain accessible."
    },
    {
      question: "What kind of candidates are available on the platform?",
      answer: "You’ll find:\n• Freshers and final-year students from Engineering, BSc IT, BCA, MCA, and Diploma backgrounds\n• Candidates looking for internships, part-time jobs, and full-time roles\n• Experienced professionals seeking better opportunities\n• Profiles across technical streams like IT, Mechanical, Civil, Electrical, Electronics, and more."
    },
    {
      question: "How do I post a job?",
      answer: "• Register as an employer\n• Complete your company profile\n• Click 'Post a Job' and fill out the listing details\n• View applications in your dashboard and connect with candidates directly."
    },
    {
      question: "Can I view candidate resumes before posting?",
      answer: "Yes, we offer a resume search option. You can search through candidate resumes and view those that match your job requirements. If you find a good match, you can contact the candidate directly through the platform."
    },
    {
      question: "Are the candidates verified?",
      answer: "Every job seeker must verify their email address before accessing the platform. Mobile numbers are not currently verified, so we recommend employers perform their own due diligence during hiring."
    },
    {
      question: "Can I post internships or part-time roles?",
      answer: "Yes! Techlyz.com supports all job types—internships, part-time, freelance, and full-time roles."
    },
    {
      question: "Is there a limit on the number of job posts?",
      answer: "Currently, there’s no posting limit. You can list as many jobs as you like—completely free."
    },
    {
      question: "Why should my company use Techlyz.com?",
      answer: "• It's 100% free right now\n• Access job-ready freshers and experienced professionals\n• Designed to support MSMEs and startups\n• We’re on a mission to help lakhs of tech graduates land their first job—and your company can be a part of that impact."
    },
    {
      question: "Can I promote my job listing for better visibility?",
      answer: "We're working on premium features like promoted listings, which will be available soon. For now, all job posts get equal visibility."
    }
  ];

  return (
    <div className="faqwrapper">
      <div className="faq-container">
        <div className="faq-accordion">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div
                className={`faq-question ${activeIndex === index ? 'active' : ''}`}
                onClick={() => toggleAnswer(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
              </div>
              <div
                className={`faq-answer ${activeIndex === index ? 'show' : ''}`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default FAQ;
