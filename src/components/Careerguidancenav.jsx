import React, { useState } from "react";
import Careerguidance1 from "./StaticComponents/Careerguidance1";
import Careerguidance2 from "./StaticComponents/Careerguidance2";
import Careerguidance3 from "./StaticComponents/Careerguidance3";
import Careerguidance4 from "./StaticComponents/Careerguidance4";
import Careerguidance5 from "./StaticComponents/Careerguidance5";
import './styles/Jobseekerdashboard.css';
import './styles/Careerguidancenav.css';


// Tab Content Map
const tabContent = [
  <Careerguidance1 />,
  <Careerguidance2 />,
  <Careerguidance3 />,
  <Careerguidance4 />,
  <Careerguidance5 />
];

const CareerguidancePage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = [
    "MECHANICAL ENGINEERING",
    "DATASCIENCE",
    "CIVIL ENGINEERING",
    "IT/CS",
    "MARINE ENGINEERING",
  ];

  return (
    <div className="navbarkestatics" style={{ display: "flex", minHeight: "80vh" }}>
      {/* Left Side Tabs */}
      <section className="page-container" >
        <div className="left-sectioncareer" >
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
      <section style={{ padding: "1rem" }}>
        {tabContent[activeIndex]}
      </section>

     
    </div>
  );
};

export default CareerguidancePage;
