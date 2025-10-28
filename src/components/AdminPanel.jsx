import React, { useState, useEffect } from 'react';
import './styles/AdminPanel.css';
import { useNavigate } from 'react-router-dom';
import EmployerSearchBar from './EmployerSearchBar';
import JobSeekerSearchBar from './JobSeekerSearchBar';
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;


const AdminPanel = () => {
  const [selectedRole, setSelectedRole] = useState('Employer');
  const [empDetails, setempDetails] = useState([]);
  const [companyName, setCompanyName] = useState('');
  const [students, setStudents] = useState('');
  const [studentName, setStudentName] = useState([]);
  const [jobSeeker, setJobSeeker] = useState(false);
  const [employer, setEmployer] = useState(true);
  const navigate = useNavigate();

  const handleSearch = ({companyName})=>{
    setCompanyName(companyName);
  }

  const handleStudentSearch = ({studentName}) =>{
    console.log("Function Called")
    setStudentName(studentName);
    console.log(studentName)
  }

  

  useEffect(()=>{
    const fetchAllEmployer = async ()=>{

      try {
        let url = `${BACKEND_LOCAL_URL}/api/employer/employer-all`
        if (companyName) url += `?companyName=${encodeURIComponent(companyName)}`
        const response =  await fetch(url)
        const data = await response.json();
        setempDetails(data);
        console.log("All Employers", data)
      } catch (error) {
        console.log("Error fetching employers", error)
      }
    } 
    fetchAllEmployer();
  },[companyName])

  useEffect(()=>{
    const fetchAllStudents = async ()=>{
     try {
      console.log("Student mounted")
      let url = `${BACKEND_LOCAL_URL}/api/student/users`
       if(studentName) url += `?studentName=${encodeURIComponent(studentName)}`
       const response = await fetch(url);
      const data = await response.json();
      setStudents(data);
     } catch (error) {
       console.log("Error fetching students", error)
     }
    }
    fetchAllStudents();
  },[studentName])

  const handleDeleteEmployer = async (empId) => {
  try {
    const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/delete/${empId}`, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Employer Deleted!");
      await fetchAllEmployer();
      // Optionally refresh the employer list
    } else {
      const errData = await response.json();
      alert(`Error: ${errData.message || "Failed to delete employer."}`);
    }
  } catch (error) {
    console.error("Error deleting employer:", error);
    alert("An error occurred while deleting employer.");
  }
};

  const handleDeleteStudent = async (seekerId) =>{
    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/delete/${seekerId}`, {
        method: "DELETE",
      })
      if(response.ok){
        alert("JobSeeker Successfully Deleted, Please refresh!");
        
      } else{
        const res = await response.json();
        console.log("Something went wrong", res.message)
      }
  
    } catch (error) {
      console.error("Failed to Delete Student", error)
      alert("Failed to delete student")
    }
   
  }
  
  
  return (
    <div className="admin-panel-dashboard">
      <div className="admin-header">
        <div className="toggle-button">
          <button
            className={selectedRole === 'JobSeeker' ? 'active' : ''}
            onClick={() => {
              setJobSeeker(true);
              setEmployer(false); // turn off Employer
              setSelectedRole('JobSeeker')}}
          >
            JobSeeker
          </button>
          <button
            className={selectedRole === 'Employer' ? 'active' : ''}
            onClick={() => {
              setEmployer(true)
              setJobSeeker(false); // turn off JobSeeker
              setSelectedRole('Employer')}}
          >
            Employer
          </button>
        </div>
      </div>

      
      
      <br />
      {  employer && (
        <>
        <EmployerSearchBar onSearch={handleSearch}/>
          <div className="card-employer-record">
        <div className="heading-record">
          <h4>Employer Records</h4>
          <button onClick={() => { navigate("/postajob") }}>
            See Jobs Posted
          </button>
          <div></div>
        </div>

        <div className="record-table-employer">
          <div className="record-row-employer header">
            <div>Create at</div>
            <div>Company Name</div>
            <div>Contact Person</div>
            <div>Location</div>
            <div>Number</div>
            <div>Email ID</div>
            <div>Action</div>
          </div>
        </div>

        <div className="record-table-employer">
          {empDetails.length > 0 ? (
            <>
              {empDetails.map((emp, index) => (
                <div key={index} className="record-row-employer">
                  <div data-label="Posted On">{new Date(emp.createdAt).toLocaleDateString()}</div>
                  <div data-label="Designation">
                    {emp.companyName}
                  </div>
                  <div data-label="contactperson">{emp.contactPerson}</div>
                  <div data-label="location"> {emp.state}
                  </div>
                  <div data-label="contactnumber">{emp.contactNo}</div>
              
                  
                  <div data-label="Email-id"
              
                  >
                    {emp.emailId}
                  </div>
                  <div data-label="Action">
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        const selectedAction = e.target.value;
                        if (selectedAction === "viewjobs") {
                          navigate(`/alljobspecificadmin/${emp._id}`)
                        } else {
                           handleDeleteEmployer(emp._id);
                        }
                      }}
                    >
                      <option value="" disabled>Select Action</option>
                      <option value="viewjobs">View All Jobs</option>
                      <option value="delete">Delete</option>
                    </select>

                  </div>
                </div>
              ))}

              
            </>
          ) : (
            <p>No Employer records found.</p>
          )}
        </div>

        
      </div>
        </>
        )
      }

      {  jobSeeker && (
        <>
        <JobSeekerSearchBar onSearch={handleStudentSearch}/>
        <div className="card-employer-record">
          <div className="heading-record">
            <h4>JobSeeker Records</h4>
            {/* <button onClick={() => { navigate("/postajob") }}>
            Se
          </button> */}

          </div>

          <div className="record-table-employer">
            <div className="record-row-employer header">
              <div>Create at</div>
              <div>Job Seeker Name</div>
              {/* <div>Contact Person</div> */}
              <div>Location</div>
              <div>Number</div>
              <div>Email ID</div>
              <div>Action</div>
            </div>
          </div>

          <div className="record-table-employer">
            {students.length > 0 ? (
              <>
                {students.map((seeker, index) => (
                  <div key={index} className="record-row-employer">
                    <div data-label="Posted On">{new Date(seeker.createdAt).toLocaleDateString()}</div>
                    <div data-label="Name">
                      {seeker.firstname}
                    </div>
                    {/* <div data-label="contactperson">{seeker.location}</div> */}
                    <div data-label="location"> {seeker.location}
                    </div>
                    <div data-label="contactnumber">{seeker.number}</div>

                    <div data-label="Email-Id"
                    >
                      {seeker.emailid}
                    </div>
                    <div style={{color:"red", fontWeight:"bolder", cursor:"pointer" }} data-label="Action" onClick={()=>{
                      handleDeleteStudent(seeker._id);
                    }}>
                    Delete
                    </div>
                  </div>
                ))}

                
              </>
            ) : (
              <p>No JobSeeker records found.</p>
            )}
          </div>


        </div>
        </>
        )
      }

    </div>
  );
};

export default AdminPanel;
