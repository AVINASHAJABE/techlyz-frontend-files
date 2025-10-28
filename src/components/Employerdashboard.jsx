import React from "react";
import "./styles/Employerdashboard.css"; // Importing the CSS file
import { useNavigate } from "react-router-dom";
import image from './assetss/LOGO.png'
import { useState, useEffect } from "react";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;


const Employerdashboard = () => {
    const navigate = useNavigate();

    const [userId, setUserId] = useState(null); // Get this from your auth system
    const [employerData, setemployerData] = useState([])
    const [jobListings, setJobListings] = useState([]);
    const [walkinListings, setWalkinListings] = useState([]);
    

    useEffect(() => {
        
        const fetchemployer = async ()=>{
            try{
                const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
                const data = await fetch(`${BACKEND_LOCAL_URL}/api/employer/profile`,{
                    
                    headers: {
                        'Authorization': `Bearer ${token}`
                      },

                })

                if (!data.ok) {
                    throw new Error("Failed to fetch employer profile");
                  }

                console.log("Response received:", data);
                const employerdata =  await data.json();
                setemployerData([employerdata]);
                setUserId(employerdata._id)
                console.log("Logged in user:", employerData);
            } catch(error){
                console.error("Error fetching users:", error);
            }
        }
        fetchemployer();


    }, [])

    useEffect(() => {
        const fetchJobs = async () => {
          try {
            const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
            const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/employer/jobspecific`, {
              headers: {
                "Authorization": `Bearer ${token}`
              }
            });
            const data = await response.json();
            setJobListings(data.jobs);
          } catch (error) {
            console.error("Error fetching jobs:", error);
          }
        };
      
        fetchJobs();
      }, []);

    useEffect(() => {
        const fetchwalkin = async () => {
          try {
            const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
              const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
              const userId = user?.id;

              if (!userId) {
                  alert("User not authenticated!");
                  return;
              }

            const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/newsletters/employer/${userId}`, {
              headers: {
                "Authorization": `Bearer ${token}`
              }
            });
              const result = await response.json();

              if (result.success && Array.isArray(result.data)) {
                  setWalkinListings(result.data); // ✅ Only set the array, not the whole object
              } else {
                  console.log("Unexpected data format:", result);
                  setWalkinListings([]);
              }
            console.log("Fetched Walkin Data:", result);
            
          } catch (error) {
            console.error("Error fetching jobs:", error);
          }
        };
        fetchwalkin();
      }, []);

      
      console.log("Kya aya hai", walkinListings);

    const selectedUser = employerData.find(user => String(user._id) === String(userId));

    const handleUpdateStatus = async (jobId, newStatus) => {
        try {
          const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/status`, {
            method: 'PATCH',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ status: newStatus }),
          });
      
          const updatedJob = await response.json();
      
          if (!response.ok) {
            console.error('Failed to update status:', updatedJob.message);
            return;
          }

          setJobListings(prev =>
            prev.map(job => job._id === jobId ? { ...job, status: newStatus } : job)
          );
      
          console.log('Status updated successfully:', updatedJob);
          // ✅ Optionally: update jobListings in state here to show updated status
        } catch (err) {
          console.error('Error updating job status:', err);
        }
      };

      const handleRepostJob = async (jobId) => {
        const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
        if (!token) return;
      
        try {
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/repost`, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          });
      
          const data = await response.json();
          if (response.ok) {
            alert("Job reposted successfully!");
            // Optionally, reload jobs or navigate
          } else {
            alert("Failed to repost job: " + data.message);
          }
        } catch (error) {
          console.error("Error reposting job:", error);
          alert("Error reposting job.");
        }
      };

      const handleRepostWalkin = async (walkinId) => {
        const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
        if (!token) return;
      
        try {
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/${walkinId}/repost`, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          });
      
          const data = await response.json();
          if (response.ok) {
            alert("Walkin reposted successfully!");
            // Optionally, reload jobs or navigate
          } else {
            alert("Failed to repost Walkin: " + data.message);
          }
        } catch (error) {
          console.error("Error reposting Walkin:", error);
          alert("Error reposting Walkin.");
        }
      };
      
      
      const handleUpdateStatusWalkin = async (walkinId, newStatus) => {
        try {
          const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      
          const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/${walkinId}/status`, {
            method: 'PATCH',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ status: newStatus }),
          });
      
          const updatedwalkin = await response.json();
      
          if (!response.ok) {
            console.error('Failed to update status:', updatedwalkin.message);
            return;
          }

          setWalkinListings(prev =>
            prev.map(walkin => walkin._id === walkinId ? { ...walkin, status: newStatus } : walkin)
          );

          
      
          console.log('Status updated successfully:', updatedwalkin);
          // ✅ Optionally: update jobListings in state here to show updated status
        } catch (err) {
          console.error('Error updating walkin status:', err);
        }
      };
    
  return (
    <div className="dashboard-container-employer">
      {/* Left Sidebar */}
      <aside className="sidebar-employer">
              <div className="profile-section">
                  <img src={selectedUser?.photo
      ? `${BACKEND_LOCAL_URL}/${selectedUser.photo.replace(/\\/g, "/")}`
      : "/default-avatar.png"} alt="Profile" className="profile-pic" />
                  <div className="profile-details">
            

                      {/* ✅ Check if employerData is available before accessing it */}
                      {employerData.length > 0 ? (
                          <>
                           
                              <h4 className="designation">{selectedUser.companyName}</h4>
                              <h4>{selectedUser.contactPerson}</h4>
                              <p><strong>Email:</strong> {selectedUser.emailId}</p>
                              <p><strong>Phone:</strong> {selectedUser.contactNo}</p>
                          </>
                      ) : (
                          <p>Loading employer details...</p> // ✅ Prevents crash on empty data
                      )}

                      <button style={{marginTop:"30px"}} onClick={() => navigate("/employer-profile")}>Edit Profile</button>
                  </div>
              </div>
              <ul>
                  <li>
                      <div className="sidebarclicks" onClick={() => { navigate("/postajob") }}>

                          <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/sidebar/summary-deactive.svg" alt="" />
                          <p >Post A Job</p>
                      </div>
                  </li>
                  <li>
                      <div className="sidebarclicks" onClick={() => { navigate("/resumesearch") }}>

                          <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/action.svg" alt="" />
                          <p >Resume Search</p>
                      </div>
                  </li>
                  <li>
                      <div className="sidebarclicks" onClick={() => navigate("/walkin")}>

                          <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/job-posting.svg" alt="" />
                          <p >Walk-In/ Campus</p>
                      </div>
                  </li>
                  {/* <li>
                <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/save-db-active.svg" alt="" />
                <p>Saved database</p>
            </li>
            <li>
                <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/communications.svg" alt="" />
                <p>Communications</p>
            </li> */}

              </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content-employer">
        <div className="greetings">
          <h3>Welcome back {selectedUser ? (
            <>
            {selectedUser.contactPerson}
            </>
          ) : (
            <p>Loading user data...</p>
          )}</h3>
          {/* <button className="logout" onClick={() => {
            localStorage.removeItem("employerToken");
            sessionStorage.removeItem("employerToken");
            // Optional: redirect to login or home page
            navigate('/employer-login') // Or wherever you want to send them
          }}>Log out</button> */}
        </div>

        {/* <p>Last 3  Activity Data&nbsp; | <span style={{color: "orange"}}>&nbsp;Usage Report</span></p> */}
        {/* Horizontal Square Cards */}
        <div className="horizontal-card-employer">
          {/* <div className="square-card-employer">

          </div> */}
          <div className="square-card-employer">
            <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/job-posted.svg" alt="" />
            <span>{jobListings.length}</span>
            <p>Job Postings</p>
          </div>
          <div onClick={() => { navigate("/studentapplicants") }} className="square-card-employer">
            <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/active-jobs.svg" alt="" />
            {/* <span className="text-square">{jobListings.length > 0 ? (
                          jobListings.map((job, index) => (
                              <div key={index} >
                                  <div>{job.responseCount ||  job.responseCount}</div>

                              </div>
                          ))
                      ) : (
                          <p>No job records found.</p> // <-- valid else part
                      )}</span> */}
            <span>
              {jobListings.reduce((total, job) => total + (job.responseCount || 0), 0)}
            </span>
            <p>Application Received</p>
          </div>
          <div className="square-card-employer">
            <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/applications.svg" alt="" />
            <span>{walkinListings.length}</span>
            <p>Walk-IN/Campus</p>
          </div>
          {/* <div className="square-card-employer">
          </div> */}
          {/* <div className="square-card-employer">
          <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/resume-searches.svg" alt="" />
          <span>0</span>
          <p>Resume Searches</p>
          </div>
          <div className="square-card-employer">
            <img src="https://corp.freshersworld.com/assets/85c66a2a/images/employer_dashboard/contacts-viewed.svg" alt="" />
            <span>0</span>
            <p>Contacts viewed</p>
          </div> */}
        </div>

        {/* Vertical Cards */}
        <div className="card-employer">
          {/* <h3>So what brings you here today?</h3> */}
          <div className="postajob-card">
            <h4>Connect with tech talent instantly</h4>
            <p>and get response</p>
            <button className="post-btn" onClick={() => { navigate("/postajob") }}>Post a job</button>
          </div>
          <div className="postajob-card">
            <h4>Want to connect faster</h4>
            <p>and need resumes immediately</p>
            <button className="post-btn" onClick={() => { navigate("/resumesearch") }} >Search Resumes</button>

          </div>
          <div className="postajob-card">
            <h4>Prefer face to face interviews</h4>
            <p>Announce</p>
            <button className="post-btn" onClick={() => navigate("/walkin")}>Walk in/Campus</button>
          </div>
        </div>


        <div className="card-employer-record">
          <div className="heading-record">
            <h4>Job Posting</h4>
            <button onClick={() => { navigate("/postajob") }}>
              Post a Job 
            </button>
            <div></div>
          </div>

          <div className="record-table-employer">
            <div className="record-row-employer header">
              <div>Posted On</div>
              <div>Designation</div>
              <div>Location</div>
              <div>Qualification</div>
              <div>Salary</div>
              <div>Applications</div>
              <div>Action</div>
            </div>
          </div>

          <div className="record-table-employer">
            {jobListings.length > 0 ? (
              <>
                {jobListings.slice(0, 4).map((job, index) => (
                  <div key={index} className="record-row-employer">
                    <div data-label="Posted On">{new Date(job.createdAt).toLocaleDateString()}</div>
                    <div  data-label="Designation" onClick={() => navigate(`/editjob/${job._id}`)}
                      style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>
                      {job.role}
                    </div>
                    <div data-label="Location">{job.location}</div>
                    <div data-label="Qualification"> {job.qualifications[0].degree || "Not Specified"}
                 </div>
                    <div data-label="Salary">{job.salary || job.customsalary}</div>
                    <div data-label="Response Count"
                      onClick={() => navigate(`/job-applicants/${job._id}`)}
                      style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
                    >
                      {job.responseCount}
                    </div>
                    <div data-label="Action">
                      <select
                        value={job.status || ""}
                        onChange={(e) => {
                          const selectedAction = e.target.value;
                          if (selectedAction === "edit") {
                            navigate(`/editjob/${job._id}`);
                          } else if (selectedAction === "repost") {
                            handleRepostJob(job._id);
                          } else {
                            handleUpdateStatus(job._id, selectedAction);
                          }
                        }}
                      >
                        <option value="active">Active</option>
                        <option value="hold">Closed</option>
                        <option value="edit">Edit</option>
                        <option value="repost">Repost</option>
                      </select>

                    </div>
                  </div>
                ))}

                {/* Show "View All Jobs" link if there are more than 2 jobs */}
                {jobListings.length > 4 && (
                  <div className="record-row-employer">
                    <div colSpan="7" style={{ textAlign: "center", width: "100%" }}>
                      <button
                        className="apply-btnn"
                        onClick={() => navigate("/alljobspecific")}
                      >
                        View All Jobs
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p>No job records found.</p>
            )}
          </div>
        </div>

        
        {/* RESUME SEARCH */}
        {/* <div className="card-employer-record">
          <div className="heading-record">
            <h4>Resume Searches</h4>
            <button onClick={() => { navigate("/resumesearch") }} >
              Resume Search &gt;&gt;
            </button>

          </div>
          <div className="record-table-employer">
            <div className="record-row-employer header">
              <div>Searched On</div>
              <div>Designation</div>
              <div>Location</div>
              <div>Qualification</div>
            </div>
          </div>
          <div className="record-table-employer">
            <div className="record-row-employer">
              <div>Data 1</div>
              <div>Data 2</div>
              <div>Data 3</div>
              <div>Data 4</div>

            </div>
            <div className="record-row-employer">
              <div>Data A</div>
              <div>Data B</div>
              <div>Data C</div>
              <div>Data D</div>

            </div>
          </div>

        </div> */}

        <div className="card-employer-record">
          <div className="heading-record">
            <h4>Walk in/Campus</h4>
            <button onClick={() => { navigate("/walkin") }}>
              Walk-In/Campus
            </button>
            <div></div>
          </div>

          <div className="record-table-employer">
            <div className="record-row-employer header">
              <div>Announced On</div>
              <div>Title</div>
              <div>Category</div>
              <div>Interested</div>
              <div>Maybe</div>
              <div>Action</div>
            </div>
          </div>

          <div className="record-table-employer">
            {walkinListings.length > 0 ? (
              <>
                {walkinListings.slice(0, 4).map((walkin, index) => (
                  <div key={index} className="record-row-employer">
                    <div data-label="Announced On">{new Date(walkin.createdAt).toLocaleDateString()}</div>
                    <div data-label="Title" onClick={() => navigate(`/newsletter/view/${walkin._id}`)}
                      style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>{walkin.title}</div>
                    <div data-label="Category">{walkin.category}</div>
                    <div data-label="Interested">👍 {walkin.interestedCount}</div>
                    <div >👎 {walkin.notInterestedCount}</div>
                    <div data-label="Action">
                      <select
                        value={walkin.status || ""}
                        onChange={(e) => {
                          const selectedAction = e.target.value;
                          if (selectedAction === "edit") {
                            navigate(`/editwalkin/${walkin._id}`);
                          } else if (selectedAction === "repost"){
                            handleRepostWalkin(walkin._id);
                          } else {
                            handleUpdateStatusWalkin(walkin._id, selectedAction);
                          }
                        }}
                      > 
                        <option value="active">Active</option>
                        <option value="hold">Closed</option>
                        <option value="edit">Edit</option>
                        <option value="repost">Repost</option>
                      </select>
                    </div>
                  </div>
                ))}

                {/* Show "View All Walk-ins" link if there are more than 2 */} 
                {walkinListings.length > 4 && (
                  <div className="record-row-employer">
                    <div colSpan="6" style={{ textAlign: "center", width: "100%" }}>
                      <button
                        className="apply-btnn"
                        onClick={() => navigate("/walkinspecific")}
                      >
                        View All 
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p>No walk-in records found.</p>
            )}
          </div>
        </div>



      </main>
    </div>
  );
};

export default Employerdashboard;
