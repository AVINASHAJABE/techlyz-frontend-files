import React, { useState } from 'react';
import './styles/interviewtips.css';
import TechnicalInterview from './StaticComponents/TechnicalInterview';
import Aptitude from './StaticComponents/Aptitude';
import OnlineInterview from './StaticComponents/OnlineInterview';
import ResumeWriting from './StaticComponents/ResumeWriting';
import GroupDiscussionGuide from './StaticComponents/GroupDiscussion';
import PersonalInterview from './StaticComponents/PersonalInterview';

// Placeholder components for each tab (you'll replace these with your actual components)
const PreparationTab = () => <div className="tab-content">Preparation content will go here</div>;
const TechniquesTab = () => <div className="tab-content">Techniques content will go here</div>;
const QuestionsTab = () => <div className="tab-content">Common Questions content will go here</div>;
const FollowUpTab = () => <div className="tab-content">Follow-up content will go here</div>;

const InterviewTips = () => {
  const [activeTab, setActiveTab] = useState('Technical Interview');

  const tabs = [
    { id: 'Technical Interview', label: 'Technical Interview', component: <TechnicalInterview /> },
    { id: 'Personal Interview', label: 'Personal Interview', component: <PersonalInterview /> },
    { id: 'Aptitude', label: 'Aptitude', component: <Aptitude /> },
    { id: 'OnlineInterview', label: 'Online Interview', component: <OnlineInterview /> },
    { id: 'ResumeWriting', label: 'Resume Writing', component: <ResumeWriting /> },
    { id: 'GroupDiscussion', label: 'Group Discussion', component: <GroupDiscussionGuide /> }
  ];

  return (
    <div className="interview-tips-container">
      <p className="interviewheadingtxt">
      An interview is a formal meeting between two people (the interviewer and the interviewee) where questions are asked by the interviewer to obtain information to find out about qualities, attitudes, wishes etc. form the interviewee.

Please keep in mind that Interview is a selection process not a rejection process. One has to prepare himself / herself before appearing for any interview.
      </p>
      <div className="tabs-header" >
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="tab-content-container">
        {tabs.find(tab => tab.id === activeTab)?.component}
      </div>
    </div>
  );
};

export default InterviewTips;