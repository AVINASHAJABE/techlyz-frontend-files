import React, { useState } from "react";
import Careerguidance1 from "./StaticComponents/Careerguidance1";
import Careerguidance2 from "./StaticComponents/Careerguidance2";
import Careerguidance3 from "./StaticComponents/Careerguidance3";
import Careerguidance4 from "./StaticComponents/Careerguidance4";
import Careerguidance5 from "./StaticComponents/Careerguidance5";
import './styles/Jobseekerdashboard.css';
import './styles/Careerguidancenav.css';
import InterviewTips from "./interviewtips";
import TechnicalInterview from "./StaticComponents/TechnicalInterview";
import OnlineInterview from "./StaticComponents/OnlineInterview";
import ResumeWriting from "./StaticComponents/ResumeWriting";
import PersonalInterview from "./StaticComponents/PersonalInterview";
import AptitudeTestGuide from "./StaticComponents/Aptitude";


// Tab Content Map
const tabContent = [
  <AptitudeTestGuide/>,
  <TechnicalInterview />,
  <PersonalInterview />,
  <OnlineInterview />,
  <ResumeWriting />
];

const InterviewTipsTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = [
    "APTITUDE TEST GUIDE",
    "TECHNICAL INTERVIEW",
    "PERSONAL INTERVIEW",
    "ONLINE INTERVIEW",
    "RESUME WRITING",
  ];

  return (
    <div className="navbarkestatics" style={{ display: "flex", minHeight: "80vh" }}>
      {/* Left Side Tabs */}
      <section className="page-container" >
        <div className="left-sectioncareer">
          <div className="tabsection">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`tab-button1nav ${activeIndex === index ? "active" : ""}`}
                onClick={() => setActiveIndex(index)}
                style={{
                  display: "block",
                  marginBottom: "10px",
                  padding: "10px",
                  width: "100%",
                  textAlign: "left",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>
      

      {/* Right Side Content */}
      <section  >
        {tabContent[activeIndex]}
      </section>

     
    </div>
  );
};

export default InterviewTipsTab;
