import React, { useEffect, useState } from 'react';
import './styles/ContactModal.css';

const ContactStudent = ({ applicant, onClose, onSend }) => {
    const [message, setMessage] = useState(
        `Dear [Candidate Name],
        
We are pleased to inform you that your profile has been shortlisted for the position of [Job Role] at [Company Name].

Please find the contact details below for further communication and next steps:

Contact Person: Mr./Ms. [Name]
Contact Number: +91 [Phone Number]
Email ID: [Email Address]

We look forward to speaking / connecting with you soon.

Best regards,
[Your Name]
[Your Company Name]`
    );
      

  const handleSend = () => {
    onSend(message);
    onClose();
  };

  

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* <h2>Contact {applicant.firstname}</h2> */}
        {/* <p><strong>Email:</strong> {applicant.emailid}</p> */}
        <textarea
          className="message-box"
          rows="8"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="modal-actions">
          <button onClick={onClose} className="cancel-btn">Cancel</button>
          <button onClick={handleSend} className="send-btn">Send</button>
        </div>
      </div>
    </div>
  );
};

export default ContactStudent;
