import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import "./styles/Jobseekerdashboard.css";
import "./styles/EmployerProfile.css";
import img from "../assets/techlyzsize.png"
import pfp from "../assets/pfp.jpeg";
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const EmployerProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employerid, setEmployerid] = useState('');
  const [editingField, setEditingField] = useState(null);
  const [users, setUsers] = useState('');
  // const [employerData, setUsers] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null); // Track active button index
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    companyUrl: "",
    contactPerson: "",
    emailId: "",
    contactNo: "",
    companyDetails: "",
    country: "",
    state: "",
    district: "",
    city: "",
    industryType:""
  });

  useEffect(() => {
    const fetchEmployerProfile = async () => {
      try {
        const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");
        const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        
        if (response.ok) {
          setFormData({
            companyName: data.companyName,
            companyUrl: data.companyUrl,
            contactPerson: data.contactPerson,
            emailId: data.emailId,
            contactNo: data.contactNo,
            companyDetails: data.companyDetails,
            country: data.country,
            state: data.state,
            district: data.district,
            city: data.city,
            photo: data.photo
          });
          setUsers(data);

          setEmployerid(data._id);
        } else {
          console.error("Failed to fetch profile:", data.error);
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchEmployerProfile();
  }, []);

  const selectedUser = users;

  const openModal = (field) => {
    setEditingField(field);
    setIsModalOpen(true);
  };

  const handleModalSave = async () => {
    const token = localStorage.getItem("employerToken") || sessionStorage.getItem("employerToken");

    try {
      // const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
      // const userId = user?.id;

      // if (!userId) {
      //   alert("User not authenticated!");
      //   return;
      // }

      if (!employerid) {
        alert("Employer ID not available");
        return;
      }

      const updatedField = { [editingField]: formData[editingField] };

      const res = await fetch(`${BACKEND_LOCAL_URL}/api/employer/profile/${employerid}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedField),
      
      });

      

      const result = await res.json();
      console.log("Updated fields: ", updatedField)

      if (res.ok) {
        alert("Profile updated successfully!");
        setIsModalOpen(false);
      } else {
        console.error("Update failed:", result.error);
        alert("Failed to update.");
      }
    } catch (error) {
      console.error("Error updating field:", error);
      alert("Something went wrong!");
      setIsModalOpen(false);
    }
  };
  
  
  

  const handleChange = (e) => {
    setFormData({ ...formData, [editingField]: e.target.value });
  };

  const handleSave = () => {
    setIsModalOpen(false);
  };

  const cardSections = ["uploadlogo", "companyprofile", "changepassword"];
  const handleClick = (index) => {
    const sectionId = cardSections[index]; // Get corresponding section ID
    const section = document.getElementById(sectionId);
    setActiveIndex(index);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" }); // Smooth scroll
    }
  };

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
  };



  // PHOTO UPLOAD
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [newPhoto, setNewPhoto] = useState(null);
  
  const openPhotoUploadModal = () => {
    setNewPhoto(null); // Reset file
    setIsPhotoModalOpen(true);
  };


  const handlePhotoUpload = async () => {
    if (!newPhoto) {
      alert("Please select a photo to upload");
      return;
    }
  
    try {
      const formData = new FormData();
      formData.append('photo', newPhoto);
  
      const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
  
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/update/empusers/${employerid}/photoupload`, {
        method: 'PATCH',
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`, // if protected route
        },
      });
  
      const result = await response.json();
      if (response.ok) {
        alert("Photo updated!");
        setUsers(result.user)
        setIsPhotoModalOpen(false);
      } else {
        alert("Failed to upload photo");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred");
    }
  };
  
  // selectedUser?.photo
  //     ? `${BACKEND_LOCAL_URL}/${selectedUser.photo.replace(/\\/g, "/")}`
  //     : "/default-avatar.png"



  return (
    <div className="page-container-employer">
      {/* Sidebar */}
      <div className="left-section1">
        <div className="profile-section profile-sectionn">
          <img src={selectedUser?.photo
      ? `${BACKEND_LOCAL_URL}/${selectedUser.photo.replace(/\\/g, "/")}`
      : "/default-avatar.png"} alt="Profile" className="profile-pic" />
          <span className="edit-icon" onClick={openPhotoUploadModal}>✏️ Update Logo</span>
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
        <div className="tabsection" style={{gap:"0px"}}>
        {["COMPANY PROFILE", "CHANGE PASSWORD"].map((tab, index) => (
            <button
              key={index}
              className={`tab-button1 ${activeIndex === index ? "active" : ""}`}
              onClick={() => {if (tab === "CHANGE PASSWORD") {
                navigate("/change-password"); // replace with your actual route
              } else  {
                handleClick(index);
              }
            }}
            >
              {tab}
            </button>
          ))}
          <br />
          <img class="image-container" src={img} alt="Description" style={{borderRadius:"5px"}} />
          
        </div>

      </div>

      <div className="secondsection">
        <div className="middle1-section">

        <div className="card-small-seeker">
            <div className="editbar">
              <h3>Industry Type*</h3>
              <span className="edit-icon" onClick={()=>{openModal("industryType")}}>✏️</span>
            </div>
            <select
              name="industryType"
              value={formData.industryType}  // Bind to formData
              onChange={(e) => setFormData({ ...formData, industryType: e.target.value })}  // Update industryType in formData
              required
              style={{ color: "rgb(128,128,128)" }}
            >
              <option value="Aerospace & Defense">Aerospace & Defense</option>
              <option value="Agriculture & Food Processing">Agriculture & Food Processing</option>
              <option value="Agritech & Agri-Business">Agritech & Agri-Business</option>
              <option value="Automotive">Automotive</option>
              <option value="Aviation">Aviation</option>
              <option value="Biotechnology">Biotechnology</option>
              <option value="Blockchain & Cryptocurrency">Blockchain & Cryptocurrency</option>
              <option value="Business Services">Business Services</option>
              <option value="Chemicals & Petrochemicals">Chemicals & Petrochemicals</option>
              <option value="Construction">Construction</option>
              <option value="Consumer Goods (FMCG)">Consumer Goods (FMCG)</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Data Science & Analytics">Data Science & Analytics</option>
              <option value="EduTech">EduTech</option>
              <option value="Ecommerce">Ecommerce</option>
              <option value="Education & Research">Education & Research</option>
              <option value="Energy (Oil & Gas, Renewable Energy)">Energy (Oil & Gas, Renewable Energy)</option>
              <option value="Environment & Sustainability">Environment & Sustainability</option>
              <option value="Event Management">Event Management</option>
              <option value="FinTech">FinTech</option>
              <option value="Financial Services & Banking">Financial Services & Banking</option>
              <option value="Fitness & Wellness">Fitness & Wellness</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Hospitality & Tourism">Hospitality & Tourism</option>
              <option value="Human Resources & Staffing">Human Resources & Staffing</option>
              <option value="Information Technology (IT)">Information Technology (IT)</option>
              <option value="Insurance">Insurance</option>
              <option value="Interior Design & Architecture">Interior Design & Architecture</option>
              <option value="Legal Services">Legal Services</option>
              <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
              <option value="Luxury Goods & Services">Luxury Goods & Services</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Marine Industry">Marine Industry</option>
              <option value="Media & Entertainment">Media & Entertainment</option>
              <option value="Mining & Metals">Mining & Metals</option>
              <option value="NGO & Non-Profit Sector">NGO & Non-Profit Sector</option>
              <option value="Oil & Gas Industry">Oil & Gas Industry</option>
              <option value="Pharmaceuticals">Pharmaceuticals</option>
              <option value="Printing & Publishing">Printing & Publishing</option>
              <option value="Public Administration & Government Services">Public Administration & Government Services</option>
              <option value="Real Estate & Urban Development">Real Estate & Urban Development</option>
              <option value="Renewable Energy">Renewable Energy</option>
              <option value="Retail & E-commerce">Retail & E-commerce</option>
              <option value="Security Services">Security Services</option>
              <option value="Services (other)">Services (other)</option>
              <option value="Smart Cities & Infrastructure Development">Smart Cities & Infrastructure Development</option>
              <option value="Sports & Recreation">Sports & Recreation</option>
              <option value="Telecommunications">Telecommunications</option>
              <option value="Textiles & Apparel">Textiles & Apparel</option>
              <option value="Trading & Import-Export">Trading & Import-Export</option>
              <option value="Transportation & Infrastructure">Transportation & Infrastructure</option>
              <option value="Utilities (Water, Electricity, Gas)">Utilities (Water, Electricity, Gas)</option>
              <option value="Venture Capital & Private Equity">Venture Capital & Private Equity</option>
              <option value="Waste Management & Recycling">Waste Management & Recycling</option>
            </select>
          </div>
          
          {/* Editable Cards (excluding CompanyDetails and Location) */}
          {Object.keys(formData).map((key) => (
            !["companyDetails", "Country", "State", "District", "City"].includes(key) && (
              <div className="card-small-seeker" key={key}>
                <div className="editbar">
                  <h3>{key.replace(/([A-Z])/g, " $1").trim().replace(/^./, str => str.toUpperCase())}</h3>
                  <span className="edit-icon" onClick={() => openModal(key)}>✏️</span>
                </div>
                <p>{formData[key]}</p>
              </div>
            )
          ))}


          {/* Location Details */}
          {/* <div className="card-small-seeker">
            <div className="editbar">
              <h3>Location Details</h3>
              <span className="edit-icon" onClick={() => openModal("LocationDetails")}>✏️</span>
            </div>
            <p>{formData.Country}, {formData.State}, {formData.District}, {formData.City}</p>
          </div> */}

          
         


          {/* Company Details Editor */}
          <div className="card-small-seeker">
            <div className="editbar">
              <h3>Company Details</h3>
            </div>
            <div className="toolbar">
              <button className="toolbar-btn" onClick={() => applyFormat("bold")}><b>B</b></button>
              <button className="toolbar-btn" onClick={() => applyFormat("italic")}><i>I</i></button>
              <button className="toolbar-btn" onClick={() => applyFormat("underline")}><u>U</u></button>
              <button className="toolbar-btn" onClick={() => applyFormat("strikeThrough")}>S</button>
              <button className="toolbar-btn" onClick={() => applyFormat("insertOrderedList")}>1.</button>
              <button className="toolbar-btn" onClick={() => applyFormat("insertUnorderedList")}>•</button>
            </div>
            <div
              className="text-editor"
              contentEditable
              onBlur={(e) => setFormData({ ...formData, companyDetails: e.target.innerHTML })}
              dangerouslySetInnerHTML={{ __html: formData.companyDetails }}
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="save-section">
          <button className="add-profile-btn-employment save-button" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <>
          <div className="overlay" onClick={() => setIsModalOpen(false)}></div>
          <div className="modalEmp">
            <h4 className="modal-title">
              Edit {editingField.replace(/([A-Z])/g, " $1").trim()}
            </h4>

            <input
              type="text"
              value={formData[editingField]}
              onChange={(e) =>
                setFormData({ ...formData, [editingField]: e.target.value })
              }
              className="input-field"
            />

            <div className="button-group">
              <button className="add-profile-btn-employment" onClick={handleModalSave}>Save</button>
              <button className="add-profile-btn-employment" onClick={() => setIsModalOpen(false)}>Close</button>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default EmployerProfile;
