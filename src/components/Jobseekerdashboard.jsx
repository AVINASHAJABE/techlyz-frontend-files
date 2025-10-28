import React, { useRef, useState, useEffect } from 'react';
import './styles/Jobseekerdashboard.css';
import { useNavigate } from "react-router-dom";
import image from './assetss/LOGO.png'
import imgSrc from "../assets/techlyzsize.png"
import pfp from '../assets/pfp.jpeg'
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;




const Jobseekerdashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Your Applies'); // Default active tab
  const scrollRef = useRef(null);
  const scrollRefCard2 = useRef(null);
  const [users, setUsers] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null); // Track active button index

  const [jobStatus, setJobStatus] = useState("Job Seeker");

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
  };
  

  // Load user data on component mount
  // useEffect(() => {

  // const storedUser = localStorage.getItem("user") || sessionStorage.getItem("user");
  // const userData = storedUser ? JSON.parse(storedUser) : null;;

  //   if (userData?.id) {
  //     setUserId(userData.id);
  //     setJobStatus(userData.jobStatus || '');
  //   }
  // }, []);

  const updateJobStatus = async (status) => {
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/job-status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken')}`
        },
        body: JSON.stringify({ jobStatus: status })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to update status');
      
      // Update local storage if needed
      const updatedUser = { ...JSON.parse(localStorage.getItem('user')), jobStatus: status };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Error updating job status:', error);
    }
  };

  const handleCheckbox = (status) => {
    // setJobStatus((prev) => (prev === value ? "" : value));
    const newStatus = jobStatus === status ? "" : status; // Toggle if same status clicked
    setJobStatus(newStatus);
    updateJobStatus(newStatus);
    console.log("updated jobstatus")
  };

  useEffect(() => {
    if (!jobStatus) {
      setJobStatus("Job Seeker");
      updateJobStatus("Job Seeker");
    }
  }, []);
  

  //SUMMARY FUNCTIONS AND STATES 
  
  const [isModalOpenSummary, setIsModalOpenSummary] = useState(false);
  const [summary, setSummary] = useState("");
  const [inputValue, setInputValue] = useState(summary);
  const handleSaveSummary = () => {
    setSummary(inputValue); // Update the summary with the new input
    setIsModalOpenSummary(false); // Close the modal
  };

  






  // SKILLS FUNCTIONS AND STATES
  const skillsList = [
    "JavaScript", "React", "Node.js", "Python", "Java", "C++", "SQL", "MongoDB", "AWS", "Docker", "Kubernetes", "GraphQL", "TypeScript", "Redux", "Express.js","Oracle"
  ];
  const [input, setinput] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [userId, setUserId] = useState(null); // Get this from your auth system
  const filteredSkills = skillsList.filter(skill =>
    skill.toLowerCase().includes(input.toLowerCase()) && !selectedSkills.includes(skill)
  );
  const addSkill = (skill) => {
    if (skill.trim() && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill.trim()]);
    }
    setinput(""); // Clear input field
  };
  const removeSkill = (skill) => {
    setSelectedSkills(selectedSkills.filter(s => s !== skill));
  };

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.id) {
        setUserId(userData.id);
    }
}, []);

const saveSkills = async () => {
  try {
      const token = localStorage.getItem('jobseekerToken') || sessionStorage.getItem('jobseekerToken')
      // Fetch existing user data to retrieve current skills
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}`, {
          method: 'GET',
          headers: {
              'Authorization': `Bearer ${token}` // Add if using JWT
          }
      });
      
      const userData = await response.json();
      if (!response.ok) throw new Error(userData.error || 'Failed to fetch user data');
      
      // Combine existing skills with new ones
      const updatedSkills = [...new Set([...userData.skills, ...selectedSkills])]; // Prevent duplicates
      
      // Send the updated skills array
      const updateResponse = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/skills`, {
          method: 'PATCH',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` // Add if using JWT
          },
          body: JSON.stringify({ skills: updatedSkills })
      });
      
      const updateData = await updateResponse.json();
      if (!updateResponse.ok) throw new Error(updateData.error || 'Failed to save skills');
      
      setIsModalOpen(false);
      alert('Skills saved:', updateData);
      console.log('Skills saved');
  } catch (error) {
      console.error('Error saving skills:', error);
  }
};







    // EDUCATION
    const [isModalOpenEducation, setIsModalOpenEducation] = useState(false);
    const [educationList, setEducationList] = useState([ 
      
    ]);
    useEffect(() => {
      const userData = JSON.parse(localStorage.getItem('user'));
      if (userData?.id) {
          setUserId(userData.id);
          // Load existing education if available
          if (userData.education) {
              setEducationList(userData.education);
          }
      }
  }, []);

  const saveEducationToBackend = async (updatedEducation) => {
    try {
      const token = localStorage.getItem('jobseekerToken') || sessionStorage.getItem('jobseekerToken')
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/education`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ education: updatedEducation })
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to save education');
        
        alert('Education saved:', data);
        console.log('Education saved');
    } catch (error) {
        console.error('Error saving education:', error);
    }
};
    const [newEducation, setNewEducation] = useState({
      qualification: "",
      university: "",
      passingYear: ""
    });
    const [editingIndex, setEditingIndex] = useState(null); // Track the index of the education being edited
   // Handles input changes
    const handleInputEducation = (e) => {
      setNewEducation({ ...newEducation, [e.target.name]: e.target.value });
    };
    const openAddModal = () => {
      setNewEducation({ qualification: "", university: "", passingYear: "" }); // Reset inputs
      setEditingIndex(null); // Ensure we're adding, not editing
      setIsModalOpenEducation(true);
    };
    const openEditModal = (index) => {
      setNewEducation(educationList[index]); // Pre-fill inputs with selected education
      setEditingIndex(index); // Track which item is being edited
      setIsModalOpenEducation(true);
    };
    // Saves new education entry
    const onSaveEducation = () => {
      if (newEducation.qualification && newEducation.university && newEducation.passingYear) {
        let updatedList;
        if (editingIndex !== null) {
          // Update existing entry
          updatedList = [...educationList];
          updatedList[editingIndex] = newEducation;
          
        } else {
          // Add new entry
          updatedList = [...educationList, newEducation];
        }
        setNewEducation({ qualification: "", university: "", passingYear: "" }); // Reset fields
        setEducationList(updatedList); 
        saveEducationToBackend(updatedList);
        setEditingIndex(null);
        setIsModalOpenEducation(false);
      }
    };



  //  PERSONAL DETAILS
    
    const [isModalOpenPersonalDetails, setisModalOpenPersonalDetails] = useState(false);
    const [editingIndexPersonalDetails, setEditingIndexPersonalDetails] = useState(null);
    const [personalDetailsList, setpersonalDetailsList] = useState([ 
      
    ]);
    const [newPersonalDetails, setNewPersonalDetails] = useState({
      dateOfBirth: "",
      city: "",
      state: "",
      country: "",
      gender: "",
      maritalStatus: ""
    });

    useEffect(() => {
      const userData = JSON.parse(localStorage.getItem('user'));
      if (userData?.id) {
        setUserId(userData.id);
    
        // Load existing personal details if available
        if (userData.personalDetails) {
          setpersonalDetailsList(userData.personalDetails);
        }
      }
    }, []);

    const savePersonalDetailsToBackend = async (updatedPersonalDetails) => {
      try {
        const token = localStorage.getItem('jobseekerToken') || sessionStorage.getItem('jobseekerToken')
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/personal-details`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ personalDetails: updatedPersonalDetails })
        });
    
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to save personal details');
    
        console.log('Personal details saved:', data);
        alert('Personal details saved');
      } catch (error) {
        console.error('Error saving personal details:', error);
      }
    };
    


    const handleInputPersonalDetails = (e) => {
      const { name, value } = e.target;
      setNewPersonalDetails((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
    

    const openAddModalPersonal = ()=>{
      setNewPersonalDetails({dateOfBirth: "",
        city: "",
        state: "",
        country: "",
        gender: "",
        maritalStatus: ""}); // Reset inputs
      setisModalOpenPersonalDetails(true);
      setEditingIndexPersonalDetails(null);
    }

    

    const onSavePersonalDetails = async ()=>{
      if (newPersonalDetails.dateOfBirth && newPersonalDetails.city && newPersonalDetails.state && newPersonalDetails.country && newPersonalDetails.gender) {
        let updatedList;
        if (editingIndexPersonalDetails !== null) {
          // Update existing entry
          updatedList = [...personalDetailsList];
          updatedList[editingIndexPersonalDetails] = newPersonalDetails;
          
        } else {
          // Add new entry
          updatedList = [...personalDetailsList, newPersonalDetails];
        }

        await savePersonalDetailsToBackend(updatedList);
        setNewPersonalDetails({dateOfBirth: "",
          city: "",
          state: "",
          country: "",
          gender: "",
          maritalStatus: ""}); // Reset inputs
        setpersonalDetailsList(updatedList); 
        setEditingIndexPersonalDetails(null);
        setisModalOpenPersonalDetails(false);
      }
    }

    const openEditModalPersonalDetails = (index)=>{
      setEditingIndexPersonalDetails(index);
      setNewPersonalDetails(personalDetailsList[index])
      setisModalOpenPersonalDetails(true);
    }

    
  
  // Experience
  const [experienceList, setExperienceList] = useState([
    ]);
  
    const [isModalOpenExp, setIsModalOpenExp] = useState(false);
    const [editingIndexExp, setEditingIndexExp] = useState(null);
    const [jobDetailsExp, setJobDetailsExp] = useState({
      title: "",
      company: "",
      type: "",
      experience: "",
      noticePeriod: "",
      keySkills: "",
      description: "",

    });
  
    // Open Modal for Adding a New Job
    const openAddModalExp = () => {
      setJobDetailsExp({ title: "", company: "", type: "", duration: "", noticePeriod: "", keySkills: "" });
      setEditingIndexExp(null);
      setIsModalOpenExp(true); 
    };
  
    // Open Modal for Editing an Existing Job
    const openEditModalExp = (index) => {
      setJobDetailsExp(experienceList[index]);
      setEditingIndexExp(index);
      setIsModalOpenExp(true);
    };
  
    // Handle Input Change
    const handleChangeExp = (e) => {
      setJobDetailsExp({ ...jobDetailsExp, [e.target.name]: e.target.value });
    };
  
    // Save Experience (Add or Update)
    const saveExperienceExp = () => {
      if (editingIndexExp !== null) {
        // Update Existing Job
        const updatedListExp = [...experienceList];
        updatedListExp[editingIndexExp] = jobDetailsExp;
        setExperienceList(updatedListExp);
      } else {
        // Add New Job
        setExperienceList([...experienceList, jobDetailsExp]);
      }
      setIsModalOpenExp(false);
    };

    const saveExperiencetoBackend = async () => {
    const {
    title,
    company,
    type,
    experience,
    noticePeriod,
    keySkills,
    description,
  } = jobDetailsExp;

  // // Basic validation
  // if (
  //   !title ||
  //   !company ||
  //   !type ||
  //   !experience ||
  //   !noticePeriod ||
  //   !keySkills ||
  //   !description
  // ) {
  //   alert("Please fill in all fields.");
  //   return;
  // }

  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/experience`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(jobDetailsExp),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to save experience.");
    }

    alert("Experience saved successfully!");

    // Reset form
    setJobDetailsExp({
      title: "",
      company: "",
      type: "",
      experience: "",
      noticePeriod: "",
      keySkills: "",
      description: "",
    });
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong while saving the experience.");
  }
};


  const handleSaveExperience = ()=>{
    saveExperienceExp();
  saveExperiencetoBackend();
  }


    // Projects
  const [isModalOpenProjects, setIsModalOpenProjects] = useState(false);
  const [projectsList, setProjectsList] = useState([]);
  const [newProject, setNewProject] = useState({ title: "", description: "", technologies: "" });
  const [editingIndexProjects, setEditingIndexProjects] = useState(null);

  const openAddModalProjects = () => {
    setNewProject({ title: "", description: "", technologies: "" });
    setEditingIndexProjects(null);
    setIsModalOpenProjects(true);
  };

  const openEditModalProjects = (index) => {
    setNewProject(projectsList[index]);
    setEditingIndexProjects(index);
    setIsModalOpenProjects(true);
  };

  const handleInputProjects = (e) => {
    const { name, value } = e.target;
    setNewProject((prev) => ({ ...prev, [name]: value }));
  };

  const onSaveProject = () => {
    if (editingIndexProjects !== null) {
      let updatedProjects = [...projectsList];
      updatedProjects[editingIndexProjects] = newProject;
      setProjectsList(updatedProjects);
    } else {
      setProjectsList([...projectsList, newProject]);
    }
    setIsModalOpenProjects(false);
  };



  // Awards and Achievements
  const [awardsList, setAwardsList] = useState([]);
const [newAward, setNewAward] = useState({ title: '', description: '', date: '' });
const [editingIndexAwards, setEditingIndexAwards] = useState(null);
const [isModalOpenAwards, setIsModalOpenAwards] = useState(false);

const handleInputAwards = (e) => {
  const { name, value } = e.target;
  setNewAward(prev => ({ ...prev, [name]: value }));
};

const openAddModalAwards = () => {
  setEditingIndexAwards(null);
  setNewAward({ title: '', description: '', date: '' });
  setIsModalOpenAwards(true);
};

const openEditModalAwards = (index) => {
  setEditingIndexAwards(index);
  setNewAward(awardsList[index]);
  setIsModalOpenAwards(true);
};

const onSaveAward = () => {
  if (editingIndexAwards !== null) {
    const updated = [...awardsList];
    updated[editingIndexAwards] = newAward;
    setAwardsList(updated);
  } else {
    setAwardsList(prev => [...prev, newAward]);
  }
  setIsModalOpenAwards(false);
  setNewAward({ title: '', description: '', date: '' });
  setEditingIndexAwards(null);
};

// Handle Certification
const [certificationList, setCertificationList] = useState([]);
const [newCertifcation, setNewCertification] = useState({ title: '', description: '', date: '' });
const [editingIndexCertification, setEditingIndexCertification] = useState(null);
const [isModalOpenCertification, setIsModalOpenCertification] = useState(false);

const handleInputCertification = (e) => {
  const { name, value } = e.target;
  setNewCertification(prev => ({ ...prev, [name]: value }));
};

const openAddModalCertification = () => {
  setEditingIndexCertification(null);
  setNewCertification({ title: '', description: '', date: '' });
  setIsModalOpenCertification(true);
};

const openEditModalCertification = (index) => {
  setEditingIndexCertification(index);
  setNewCertification(certificationsList[index]);
  setIsModalOpenCertification(true);
};

const onSaveCertification = () => {
  if (editingIndexCertification !== null) {
    const updated = [...certificationsList];
    updated[editingIndexCertification] = newCertification;
    setCertificationList(updated);
  } else {
    setCertificationList(prev => [...prev, newCertification]);
  }
  setIsModalOpenCertification(false);
  setNewCertification({ title: '', description: '', date: '' });
  setEditingIndexCertification(null);
};




// UPLOAD CV
const [selectedCV, setSelectedCV] = useState(null);
const handleCVUpload = async () => {
  if (!selectedCV) {
    alert("Please select a resume file first.");
    return;
  }

  const formData = new FormData();
  formData.append("cv", selectedCV);

  try {
    const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/resumeupload`, {
      method: "PATCH",
      body: formData,
    });

    const result = await response.json();

    if (response.ok) {
      alert("Resume uploaded successfully!");
      // optionally refresh user profile or state
    } else {
      alert(result.error || "Upload failed. Please try again.");
    }
  } catch (err) {
    console.error("CV upload error:", err);
    alert("Something went wrong.");
  }
};


// UPLOAD PHOTO

const handlePhotoUpload = async () => {
  if (!newPhoto) {
    alert("Please select a photo to upload");
    return;
  }

  try {
    const formData = new FormData();
    formData.append('photo', newPhoto);

    const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');

    const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/update/users/${userId}/photoupload`, {
      method: 'PATCH',
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`, // if protected route
      },
    });

    const result = await response.json();
    if (response.ok) {
      alert("Photo updated!");
      setUsers(result.user); // update UI with new photo
      setIsPhotoModalOpen(false);
    } else {
      alert("Failed to upload photo!");
    }
  } catch (error) {
    console.error("Upload error:", error);
    alert("An error occurred");
  }
};

const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
const [newPhoto, setNewPhoto] = useState(null);

const openPhotoUploadModal = () => {
  setNewPhoto(null); // Reset file
  setIsPhotoModalOpen(true);
};




  // Chectaboxes
  const [selectedStatus, setSelectedStatus] = useState("");

  const handleCheckboxChange = (status) => {
    setSelectedStatus(status);
  };


  
  const tabs = ["Your Applies", "Profile", "You Might Like", "Preferences"];

  
  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const scrollLeft = (ref) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = (ref) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };


  
  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('jobseekertoken') || sessionStorage.getItem('jobseekertoken');
  
      try {
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
  
        if (!response.ok) {
          throw new Error("Failed to fetch user profile");
        }
  
        const userData = await response.json();
        setUsers(userData); // If you're still using `setUsers`, store user in array form
        console.log("Logged in user:", userData);
      } catch (error) {
        console.error("Error fetching user profile:", error);
      }
    };
  
    fetchUserProfile();
  }, []);
  

      const selectedUser = users
      const cardSections = ["summary","resume", "skills", "education", "experience", "projects", "personal-details", "awards", "jobs"];
    
    // Navigation Sidebar
    const handleClick = (index) => {
      const sectionId = cardSections[index]; // Get corresponding section ID
      const section = document.getElementById(sectionId);
      setActiveIndex(index);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" }); // Smooth scroll
      }
    };


  return (
    <div className="page-container">
      {/* Left Section */}
      <div className="left-section">
        <div className="profile-section">
            <img src={selectedUser?.photo
      ? `${BACKEND_LOCAL_URL}/${selectedUser.photo.replace(/\\/g, "/")}`
      : "/default-avatar.png"} alt="Profile" className="profile-pic-jobseeker" /> 
            <span className="edit-icon" onClick={openPhotoUploadModal}>✏️ Update Photo</span>  
        </div>
        {isPhotoModalOpen && (
          <div className="modal">
            <div className="modal-content">
              <h3>Upload or Replace Photo</h3>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setNewPhoto(e.target.files[0])}
              />
              <div style={{ marginTop: "10px" }}>
                <button onClick={handlePhotoUpload}>Upload</button>
                <button onClick={() => setIsPhotoModalOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}


        {/* Vertical Tabs Section */}
        <div className='tabsectionJob' style={{gap:"0px"}}>
          {["SUMMARY","RESUME", "TECHNICAL SKILLS","EDUCATION","EXPERIENCE","PROJECTS", "PERSONAL DETAILS", "AWARDS & ACHIEVEMENTS", "CERTIFICATION","RECOMMENDED JOBS"].map((tab, index) => (
            <button
              key={index}
              className={`tab-button1 ${activeIndex === index ? "active" : ""}`}
              onClick={() => handleClick(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Middle Section */}
      <div className="middle-section">
        <div className="greetings">
          <h3>Welcome back {selectedUser ? (
            <>
              {selectedUser.firstname}!
            </>
          ) : (
            <p>Loading user data...</p>
          )} </h3>
        </div>

        {/* Backend Reflection Details Card*/}
        <div className="Deet-card" style={{ scrollMarginTop: "150px" }}>
          {selectedUser ? (
            <>
              <h2>{selectedUser.firstname} {selectedUser.lastname}</h2>
              <p><strong>Email:</strong> {selectedUser.emailid}</p>
              <p><strong>Phone:</strong> {selectedUser.number}</p>
            </>
          ) : (
            <p>Loading user data...</p>
          )}
        </div>


        {/* Personal Details */}
        <div id="personal-details" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Personal Details</h3>
            <span className="edit-icon" onClick={openAddModalPersonal} style={{ color: "blue" }}>Add Personal Details</span>
          </div>
          {personalDetailsList.map((detail, index) => (
            <div key={index} className="job-card-employment">
              <div className="job-header-employment">
                <h2>{detail.dateOfBirth}</h2>
                <span className="edit-btn-employment" onClick={() => openEditModalPersonalDetails(index)}>✏️ edit</span>
              </div>
              <p className="company-employment">City: {detail.city}</p>
              <p className="employment-type-employment">State: {detail.state}</p>
              <p className="employment-type-employment">Country: {detail.country}</p>
              <p className="employment-type-employment">Gender: {detail.gender}</p>
              <p className="employment-type-employment">Marital Status: {detail.maritalStatus}</p>
            </div>
          ))}
        </div>
        {
          isModalOpenPersonalDetails &&
          (
            <>
              <div className="overlay" onClick={() => setisModalOpenPersonalDetails(false)}></div>
              <div className="modal">
                <h4>{editingIndexPersonalDetails !== null ? "Edit Education" : "Add Education"}</h4>
                <p>Add your personal information</p>

                <div className="inputfields">
                  <label>
                    Date of Birth:
                    <input type="date" onChange={handleInputPersonalDetails} name="dateOfBirth" value={newPersonalDetails.dateOfBirth} />
                  </label>

                  <label>
                    City:
                    <input type="text" name="city" placeholder="Enter your city" value={newPersonalDetails.city} onChange={handleInputPersonalDetails} />
                  </label>

                  <label>
                    State:
                    <input type="text" name="state" placeholder="Enter your state" value={newPersonalDetails.state} onChange={handleInputPersonalDetails} />
                  </label>

                  <label>
                    Country:
                    <input type="text" name="country" placeholder="Enter your country" value={newPersonalDetails.country} onChange={handleInputPersonalDetails} />
                  </label>

                  <label>
                    Gender:
                    <select name="gender" value={newPersonalDetails.gender} onChange={handleInputPersonalDetails}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </label>

                  <label>
                    Marital Status:
                    <select name="maritalStatus" value={newPersonalDetails.maritalStatus} onChange={handleInputPersonalDetails}>
                      <option value="">Select Marital Status</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                    </select>
                  </label>
                </div>

                <div className="button-group">
                  <button className="add-profile-btn-employment" onClick={onSavePersonalDetails}>{editingIndexPersonalDetails !== null ? "Update" : "Save"}</button>
                  <button className="add-profile-btn-employment" onClick={() => setisModalOpenPersonalDetails(false)} >Close</button>
                </div>
              </div>
            </>
          )
        }


        {/* SUMMARY */}
        <div className="summary" >
          {/* Overlay to close modal */}
          {isModalOpenSummary && (
            <div className="overlay" onClick={() => setIsModalOpenSummary(false)}></div>
          )}

          {/* Summary Card */}
          <div id="summary" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
            <div className="editbar">
              <h3 style={{ marginTop: "0px", textAlign: "left", fontWeight: "600", fontSize: "20px" }}>
                Summary
              </h3>
              <span className="edit-icon" onClick={() => setIsModalOpenSummary(true)}>✏️</span>
            </div>
            <p className="summary-text">{summary}</p>
          </div>

          {/* Modal for Editing Summary */}
          {isModalOpenSummary && (
            <div className="modal">
              <h4>Edit Summary</h4>
              <p>Add a summary about yourself that best defines your expertise</p>

              <input
                type="text"
                className="w-full p-2 border rounded-lg"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="e.g. An IT professional, seeking a job as a Python Developer"
              />

              {/* Save and Close Buttons */}
              <div className="button-group">
                <button className="add-profile-btn-employment" onClick={handleSaveSummary}>
                  Save
                </button>
                <button className="add-profile-btn-employment" onClick={() => setIsModalOpenSummary(false)}>
                  Close
                </button>
              </div>
            </div>
          )}
        </div>


        {/* Upload CV */}
        <div id="resume" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <h3 style={{ marginTop: "0px", textAlign: "left", fontWeight: "600", fontSize: "20px" }}>Resume</h3>
          <div className="uploadCV">
            <div className="skills-group-seeker">
              <label htmlFor="cvUpload">Upload Resume</label>
              <input type="file" id="cvUpload" accept=".pdf,.doc,.docx" onChange={(e) => setSelectedCV(e.target.files[0])} />
              {selectedCV && (
                <p style={{ marginTop: "8px", color: "#333", fontWeight: "500" }}>
                {selectedCV.name}
                </p>
              )}
            </div>
            <p>Supported Formats: doc, docx, rtf, pdf, upto 2 MB</p>
          </div>
          <button onClick={handleCVUpload} className="btn-submit">
            Upload Resume
          </button>
        </div>



        {/* Key Skills */}
        <div className="keyskills" id="skills" style={{ scrollMarginTop: "150px" }}>
          {isModalOpen && <div className="overlay" onClick={() => setIsModalOpen(false)}></div>}
          <div className="card-small-seeker">
            <div className="editbar">
              <h3>Technical Skills</h3>
              <span className="edit-icon" onClick={() => setIsModalOpen(true)}>✏️ edit</span>
            </div>
            <div className="roundskills">
              {/* Selected Skills */}
              {selectedSkills.map(skill => (
                <span key={skill} className="selectedskills">
                  {skill}
                  <a onClick={() => removeSkill(skill)} className="cross">✖</a>
                </span>
              ))}
            </div>
          </div>
          {isModalOpen && (
            <div className="modal">
              <h4>Edit Technical Skills</h4>
              <p>Add skills that showcase your expertise</p>
              <div className="roundskills">
                {/* Selected Skills */}
                {selectedSkills.map(skill => (
                  <span key={skill} className="selectedskills">
                    {skill}
                    <a onClick={() => removeSkill(skill)} className="cross">✖</a>
                  </span>
                ))}
              </div>


              {/* Search Bar */}
              <input
                type="text"
                className=""
                placeholder="Search skills..."
                value={input}
                onChange={(e) => setinput(e.target.value)}
              />

              {/* Suggestions */}
              {input && (
                <ul className="suggestions-list">
                  {filteredSkills.length > 0 ? (
                    filteredSkills.map(skill => (
                      <li
                        key={skill}
                        className="selectdem"
                        onClick={() => addSkill(skill)}
                      >
                        {skill}
                      </li>
                    ))
                  ) : (
                    <li className="selectdem" onClick={() => addSkill(input)}>Add "{input}"</li>
                  )}
                </ul>
              )}

              <div className="button-group">

                <button style={{ width: "50%" }} className="add-profile-btn-employment" onClick={saveSkills}>Save</button>
                <button style={{ width: "50%" }} className="add-profile-btn-employment" onClick={() => setIsModalOpen(false)}>Close</button>
              </div>

            </div>
          )}
        </div>


        {/* Education */}
        <div id="education" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Education</h3>
            <span className="edit-icon" onClick={openAddModal} style={{ color: "blue" }}>Add Education</span>
          </div>
          {educationList.map((edu, index) => (
            <div key={index} className="job-card-employment">
              <div className="job-header-employment">
                <h2>{edu.qualification}</h2>
                <span className="edit-btn-employment" onClick={() => openEditModal(index)}>✏️ edit</span>
              </div>
              <p className="company-employment">{edu.university}</p>
              <p className="employment-type-employment">{edu.passingYear}</p>
            </div>
          ))}
          {isModalOpenEducation && (
            <>

              <div className="overlay" onClick={() => setIsModalOpenEducation(false)}></div>
              <div className="modal">
                <h4>{editingIndex !== null ? "Edit Education" : "Add Education"}</h4>
                <p>Add Qualifications and corresponding fields</p>
                <div className="inputfields">
                  <label>
                    Qualification:
                    {/* <input type="text" name="qualification" value={newEducation.qualification} onChange={handleInputEducation} placeholder="Add Qualification" /> */}
                    <select name="qualification" value={newEducation.qualification} onChange={handleInputEducation}>
                      <option value="">Qualifications</option>
                      <option value="Diploma">Diploma</option>
                      <option value="Bachelors">Bachelors</option>
                      <option value="Masters">Masters</option>
                      <option value="HSC">HSC/12th</option>
                      <option value="SSC">SSC/10th</option>
                    </select>
                  </label>

                  <label>
                    University/School:
                    <input type="text" name="university" value={newEducation.university} onChange={handleInputEducation} placeholder="Enter University/School" />
                  </label>

                  {/* <label>
                  Passing year
                  <input type="text" name="year" value={newEducation.year} onChange={handleInputEducation} placeholder="Pass out date" />
                </label> */}


                  <select name="passingYear" value={newEducation.year} onChange={handleInputEducation} >
                    <option value="">Passing year</option>
                    {Array.from({ length: 40 }, (_, i) => 1990 + i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <div className="button-group">
                  <button className="add-profile-btn-employment" onClick={onSaveEducation}>{editingIndex !== null ? "Update" : "Save"}</button>
                  <button className="add-profile-btn-employment" onClick={() => setIsModalOpenEducation(false)}>Close</button>
                </div>

              </div>
            </>
          )}
        </div>



        {/* Experience */}
        <div id="experience" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Experience</h3>
            <span className="edit-icon" onClick={openAddModalExp} style={{ color: "blue" }}>Add Employment</span>
          </div>

          {experienceList.map((exp, index) => (
            <div key={index} className="job-card-employment">
              <div className="job-header-employment">
                <h2>{exp.title}</h2>
                <span className="edit-btn-employment" onClick={() => openEditModalExp(index)}>✏️ edit</span>
              </div>
              <p className="company-employment">{exp.company}</p>
              {/* <p className="employment-type-employment">{exp.type}</p> */}
              <p className="duration-employment">{exp.duration}</p>
              <p className="notice-period-employment">{exp.noticePeriod}</p>
              <p className="notice-period-employment">{exp.description}</p>
              {/* <button className="add-profile-btn-employment">Add job profile</button> */}
              {/* <p className="key-skills-employment"><strong>Top 5 key skills:</strong> {exp.keySkills}</p> */}
            </div>
          ))}

          {isModalOpenExp && (
            <>
              <div className="overlay" onClick={() => setIsModalOpenEducation(false)}></div>

              <div className="modal">
                <h4>{editingIndexExp !== null ? "Edit Experience" : "Add Experience"}</h4>

                <div>

                  <label>Job Title:</label>
                  <input type="text" name="title" value={jobDetailsExp.title} onChange={handleChangeExp} placeholder="Enter job title" />
                </div>

                <div>

                  <label>Company:</label>
                  <input type="text" name="company" value={jobDetailsExp.company} onChange={handleChangeExp} placeholder="Enter company name" />
                </div>

                <div>

                  <label style={{ paddingBottom: "20px" }}>Job Description:</label>
                  <div className="form-group1">
                    {/* Toolbar for rich text formatting */}
                    <div className="toolbarr">
                      <button
                        type="button"
                        className="toolbar-btnn"
                        onClick={() => applyFormat("bold")}
                        title="Bold"
                      >
                        <b>B</b>
                      </button>
                      <button
                        type="button"
                        className="toolbar-btnn"
                        onClick={() => applyFormat("italic")}
                        title="Italic"
                      >
                        <i>I</i>
                      </button>
                      <button
                        type="button"
                        className="toolbar-btnn"
                        onClick={() => applyFormat("underline")}
                        title="Underline"
                      >
                        <u>U</u>
                      </button>

                      <button
                        type="button"
                        className="toolbar-btnn"
                        onClick={() => applyFormat("insertOrderedList")}
                        title="Numbered List"
                      >
                        1.
                      </button>
                      <button
                        type="button"
                        className="toolbar-btnn"
                        onClick={() => applyFormat("insertUnorderedList")}
                        title="Bullet List"
                      >
                        •
                      </button>
                    </div>

                    {/* Rich Text Editor (replaces textarea) */}
                    <div
                      className="rich-text-editor"
                      contentEditable
                      onBlur={(e) => handleChangeExp({
                        target: {
                          name: "description",
                          value: e.target.innerHTML
                        }
                      })}
                      dangerouslySetInnerHTML={{ __html: jobDetailsExp.description }}
                      placeholder="Briefly describe your responsibilities and achievements"
                      style={{
                        minHeight: "100px",
                        border: "1px solid #ccc",
                        padding: "8px",
                        borderRadius: "4px",
                        marginTop: "5px",
                        outline: "none"
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label>Experience:</label>
                  <div>
                    <select
                      name="experience"
                      required
                      onChange={handleChangeExp}
                      value={jobDetailsExp.experience} // Optional but good UX
                      style={{ color: "rgb(128,128,128)" }}
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1+ year">1+ year</option>
                      <option value="3+ years">3+ years</option>
                      <option value="5+ years">5+ years</option>
                      <option value="10+ years">10+ years</option>
                      <option value="15+ years">15+ years</option>
                    </select>
                  </div>
                </div>

                <div>

                  <label>Notice Period:</label>
                  <input type="text" name="noticePeriod" value={jobDetailsExp.noticePeriod} onChange={handleChangeExp} placeholder="e.g., 15 Days or less" />
                </div>

                <div className="button-group">

                  <button className="add-profile-btn-employment" onClick={handleSaveExperience}>Save</button>
                  <button className="add-profile-btn-employment" onClick={() => setIsModalOpenExp(false)}>Close</button>
                </div>
              </div>
            </>
          )}
        </div>



        {/* Projects */}
        <div id="projects" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Projects</h3>
            <span className="edit-icon" onClick={openAddModalProjects} style={{ color: "blue" }}>Add Projects</span>
          </div>

          {projectsList.length > 0 ? (
            projectsList.map((project, index) => (
              <div key={index} className="job-card-employment">
                <div className="job-header-employment">
                  <h2>{project.title}</h2>
                  <span className="edit-btn-employment" onClick={() => openEditModalProjects(index)}>✏️ edit</span>
                </div>
                <p className="company-employment"><strong>Description:</strong> {project.description}</p>
                <p className="employment-type-employment"><strong>Technologies Used:</strong> {project.technologies}</p>
              </div>
            ))
          ) : (
            <div className="job-card-employment">
              <p className="company-employment" style={{ color: "grey" }}>
                Stand out to employers by adding details about projects that you have done so far.
              </p>
            </div>
          )}

          {isModalOpenProjects && (
            <>
              {/* Overlay */}
              <div className="overlay" onClick={() => setIsModalOpenProjects(false)}></div>

              {/* Modal */}
              <div className="modal">
                <h4>{editingIndexProjects !== null ? "Edit Project" : "Add Project"}</h4>
                <p>Add details about your projects, including technologies used.</p>

                <div className="inputfields">
                  <label>
                    Project Title:
                    <input type="text" name="title" value={newProject.title} onChange={handleInputProjects} placeholder="Project Title" />
                  </label>

                  <label>

                    Description:
                    <textarea name="description" value={newProject.description} onChange={handleInputProjects} placeholder="Project Description"></textarea>
                  </label>

                  <label>
                    Technologies Used:
                    <input type="text" name="technologies" value={newProject.technologies} onChange={handleInputProjects} placeholder="Technologies (comma-separated)" />
                  </label>
                </div>


                <div className="button-group">

                  <button className="add-profile-btn-employment" onClick={onSaveProject}>
                    {editingIndexProjects !== null ? "Update" : "Save"}
                  </button>
                  <button className="add-profile-btn-employment" onClick={() => setIsModalOpenProjects(false)}>Close</button>
                </div>
              </div>
            </>
          )}
        </div>



        {/* Awards */}
        <div id="awards" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Awards & Achievements</h3>
            <span className="edit-icon" onClick={openAddModalAwards} style={{ color: "blue" }}>
              Add Achievement
            </span>
          </div>

          {awardsList.length > 0 ? (
            awardsList.map((award, index) => (
              <div key={index} className="job-card-employment">
                <div className="job-header-employment">
                  <h2>{award.title}</h2>
                  <span className="edit-btn-employment" onClick={() => openEditModalAwards(index)}>✏️ edit</span>
                </div>
                <p className="company-employment"><strong>Description:</strong> {award.description}</p>
                <p className="employment-type-employment"><strong>Date:</strong> {award.date}</p>
              </div>
            ))
          ) : (
            <div className="job-card-employment">
              <p className="company-employment" style={{ color: "grey" }}>
                Let employers know about awards or achievements that highlight your excellence.
              </p>
            </div>
          )}

          {isModalOpenAwards && (
            <>
              <div className="overlay" onClick={() => setIsModalOpenAwards(false)}></div>

              <div className="modal">
                <h4>{editingIndexAwards !== null ? "Edit Achievement" : "Add Achievement"}</h4>
                <p>Add details about awards, certifications, or recognitions.</p>
                <div className="inputfields">
                  <label>
                    Title:
                    <input
                      type="text"
                      name="title"
                      value={newAward.title}
                      onChange={handleInputAwards}
                      placeholder="Award Title"
                    />
                  </label>

                  <label>
                    Description:
                    <textarea
                      name="description"
                      value={newAward.description}
                      onChange={handleInputAwards}
                      placeholder="Brief description"
                    />
                  </label>

                  <label>
                    Date:
                    <input
                      type="date"
                      name="date"
                      value={newAward.date}
                      onChange={handleInputAwards}
                    />
                  </label>
                </div>

                <div className="button-group">
                  <button className="add-profile-btn-employment" onClick={onSaveAward}>
                    {editingIndexAwards !== null ? "Update" : "Save"}
                  </button>
                  <button className="add-profile-btn-employment" onClick={() => setIsModalOpenAwards(false)}>Close</button>
                </div>
              </div>
            </>
          )}
        </div>


        <div id="certification" className="card-small-seeker" style={{ scrollMarginTop: "150px" }}>
          <div className="editbar">
            <h3>Certifications</h3>
            <span className="edit-icon" onClick={openAddModalCertification} style={{ color: "blue" }}>
              Add Certifications
            </span>
          </div>

          {certificationList.length > 0 ? (
            certificationList.map((certification, index) => (
              <div key={index} className="job-card-employment">
                <div className="job-header-employment">
                  <h2>{certification.title}</h2>
                  <span className="edit-btn-employment" onClick={() => openEditModalCertification(index)}>✏️ edit</span>
                </div>
                <p className="company-employment"><strong>Description:</strong> {certification.description}</p>
                <p className="employment-type-employment"><strong>Date:</strong> {certification.date}</p>
              </div>
            ))
          ) : (
            <div className="job-card-employment">
              <p className="company-employment" style={{ color: "grey" }}>
                Let employers know about your certification that highlight your excellence.
              </p>
            </div>
          )}

          {isModalOpenCertification && (
            <>
              <div className="overlay" onClick={() => setIsModalOpenCertification(false)}></div>

              <div className="modal">
                <h4>{editingIndexCertification !== null ? "Edit Achievement" : "Add Achievement"}</h4>
                <p>Add details about awards, certifications, or recognitions.</p>
                <div className="inputfields">
                  <label>
                    Title:
                    <input
                      type="text"
                      name="title"
                      value={newCertifcation.title}
                      onChange={handleInputCertification}
                      placeholder="Award Title"
                    />
                  </label>

                  <label>
                    Description:
                    <textarea
                      name="description"
                      value={newCertifcation.description}
                      onChange={handleInputCertification}
                      placeholder="Brief description"
                    />
                  </label>

                  <label>
                    Date:
                    <input
                      type="date"
                      name="date"
                      value={newCertifcation.date}
                      onChange={handleInputCertification}
                    />
                  </label>
                </div>

                <div className="button-group">
                  <button className="add-profile-btn-employment" onClick={onSaveCertification}>
                    {editingIndexCertification !== null ? "Update" : "Save"}
                  </button>
                  <button className="add-profile-btn-employment" onClick={() => setIsModalOpenCertification(false)}>Close</button>
                </div>
              </div>
            </>
          )}
        </div>

      </div>


      {/* Right Section */}
      <div className="right-section" style={{ backgroundColor: "white" }}>

        <div className="card1">
          <p>Current Job Status</p>

          <label className="job-status">
            <input
              type="checkbox"
              defaultChecked
              checked={jobStatus === "Job Seeker"}
              onChange={() => handleCheckbox("Job Seeker")}
            />
            <span>Job Seeker</span>
          </label>

          <label className="job-status">
            <input
              type="checkbox"
              checked={jobStatus === "Internship"}
              onChange={() => handleCheckbox("Internship")}
            />
            <span>Internship</span>
          </label>

          <label className="job-status">
            <input
              type="checkbox"
              checked={jobStatus === "Received Offer, Thanks! No Longer Searching"}
              onChange={() => handleCheckbox("Received Offer, Thanks! No Longer Searching")}
            />
            <span>Received Offer, Thanks! No Longer Searching</span>
          </label>
        </div>

        <div className="card2Job">
          <img className="image-container" src={imgSrc} alt="Description" />
        </div>
      </div>

    </div>
  );
};

export default Jobseekerdashboard;