import React from 'react';
import './styles/Jobseekerprofile.css';
import pfp from '../assets/pfp.jpeg';

const Jobseekerprofile = () => {
  return (
    <div className="profile-page-profile">
      {/* Main Profile Card */}
      <div className="main-profile-card-profile">
        <div className="profile-picture-profile"><img src={pfp} className="pfp-class" alt="" /></div>
        <div className="profile-details-profile">
          <div className="deets1">
            <h3>Sumeet Bhimanpally</h3>
            <p >Web Developer - Sofyware Engineer - AI Enthusiast</p>
            <p >at Flickstree Media and consulting</p>
          </div>
          <div className="deets2">
            <div className="subdeets1">
            <div>
                <h5>Mumbai, India</h5>
              </div>
              <div>
                <h5>14 years</h5>
              </div>
              <div>
                <h5>15,00,000</h5>
              </div>
            </div>
            <div className="subdeets2">
              <div>
                <h5>9004897265</h5>
              </div>
              <div>
                <h5>sumeetb271001@gmail.com</h5>
              </div>
              <div>
                <h5>15 days or less notice period</h5>
              </div>
            </div>
          </div>
        </div>
        <div className="embedded-card-profile">
          <div>
            <a href="">Verify Email</a>
          </div>
          <div>
            <a href="">Add photo</a>
          </div>
          <div>
            <a href="">Add job summary</a>
          </div>
          <button className='embedded-button'>Add 4 missing details</button>
        </div>
      </div>

      {/* Two Sections */}
      <div className="bottom-sections-profile">
        {/* Left Sidebar */}
        <div className="left-sidebar-profile">
          <ul className="listofleft">
            <li className="sideheading">
              <strong>Quick Links</strong>
              
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              <a href="">Update</a>
            </li>
            <li className="sidecontent">
              <span>Resume</span>
             
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              
            </li>
            <li className="sidecontent">
              <span>Resume</span>
              
            </li>

          </ul>
        </div>
        
        {/* List of Rectangular Cards */}
        <div className="card-list-profile">
          <div className="rectangular-card-profile">
            
          </div>
          <div className="rectangular-card-profile">Card 2</div>
          <div className="rectangular-card-profile">Card 3</div>
          <div className="rectangular-card-profile">Card 4</div>
          <div className="rectangular-card-profile">Card 5</div>
          <div className="rectangular-card-profile">Card 6</div>
        </div>
      </div>
    </div>
  );
};

export default Jobseekerprofile;
