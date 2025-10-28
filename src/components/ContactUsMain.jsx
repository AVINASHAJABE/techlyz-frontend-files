import React, { useState } from 'react';
import "./styles/ContactUsMain.css"
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL
// const { RecaptchaEnterpriseServiceClient } = require('@google-cloud/recaptcha-enterprise');
// import ReCAPTCHA from 'react-google-recaptcha';



const ContactUsMain = () => {
  // const [captchaValue, setCaptchaValue] = useState(null);
  // const [formData, setFormData] = useState({
  //   name: '',
  //   mobile: '',
  //   email: '',
  //   website: '',
  //   subject: '',
  //   message: ''
  // });

  // const handleCaptcha = (value) => {
  //   setCaptchaValue(value); // This is the token
  // };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!captchaValue) {
  //     alert('Please verify the CAPTCHA.');
  //     return;
  //   }

    
  //   const submittedLead = await fetch (`${BACKEND_LOCAL_URL}/api/contactus/lead`,{
  //     method: "POST",
  //     body: JSON.stringify({...formData, captchaValue }),
  //     headers: {
  //         'Content-type': 'application/json'
  //     }
  // })

  //   const submittedtechLead = await fetch (`${BACKEND_LOCAL_URL}/api/contactus/leadtech`,{
  //     method: "POST",
  //     body: JSON.stringify(formData),
  //     headers: {
  //         'Content-type': 'application/json'
  //     }
  // })
  //   console.log(formData);
  //   // alert('Yo');

  //   const receivedLead = await submittedLead.json();
  //   console.log(receivedLead);
  //   if(receivedLead){
  //     alert("Thank you for contacting. Our team will get back to you soon!")
  //   }
  // };

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    website: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get reCAPTCHA token for 'contact_form' action
    const token = await window.grecaptcha.enterprise.execute('6LcEHn8rAAAAAF4OEEiuQ4FRTJHiW_CF-RLxGISs', { action: 'contact_form' });

    if (!token) {
      alert("CAPTCHA verification failed.");
      return;
    }

    try {
      const submittedLead = await fetch(`${BACKEND_LOCAL_URL}/api/contactus/lead`, {
        method: "POST",
        body: JSON.stringify({ ...formData, captchaToken: token }),
        headers: { 'Content-type': 'application/json' },
      });

      const submittedtechLead = await fetch(`${BACKEND_LOCAL_URL}/api/contactus/leadtech`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { 'Content-type': 'application/json' },
      });

      const receivedLead = await submittedLead.json();
      console.log(receivedLead);
      if (receivedLead) {
        alert("Thank you for contacting. Our team will get back to you soon!");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong while submitting.");
    }
  };

  return (
    <div className="contact-us-container">
      <h1>Contact Us</h1>
      <div className="contact-columns">
        {/* Left Column - Company Info */}
        <div className="company-info">
          <div className="contact-methods">
            <h2>For Job Seekers</h2>
            <p>
              <strong>Email:</strong> jobseeker@techlyz.com
            </p>
          </div>

          <div className="contact-methods">
            <h2>For Employers</h2>
            <p>
              <strong>Email:</strong> employer@techlyz.com
            </p>
          </div> 
          <div className="contact-methods">
            <h2>For any Queries or Suggestions</h2>
            <p>
              <strong>Email:</strong> support@techlyz.com
            </p>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="contact-form">
        <div className='Query'>Please Send us a message if you have any Queries!</div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="mobile">Mobile / Telephone *</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="website">Website</label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* <ReCAPTCHA
              sitekey="6LcEHn8rAAAAAF4OEEiuQ4FRTJHiW_CF-RLxGISs"
              onChange={handleCaptcha}
            /> */}


            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUsMain;