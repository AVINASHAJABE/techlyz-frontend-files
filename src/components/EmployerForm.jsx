import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/EmployerForm.css";
import imgSrc from "../assets/techlyzsize.png";
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const EmployerForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    companyUrl: "",
    country: "India",
    state: "",
    district: "",
    city: "",
    companyDetails: "",
    contactPerson: "",
    contactNo: "",
    emailId: "",
    password: "",
    confirmPassword: "",
    employees: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.companyName.trim()) newErrors.companyName = "Company Name is required.";
    if (!formData.companyUrl.trim()) newErrors.companyUrl = "Company URL is required.";
    if (!formData.country.trim()) newErrors.country = "Country is required.";
    if (!formData.state.trim()) newErrors.state = "State is required.";
    if (!formData.district.trim()) newErrors.district = "District is required.";
    if (!formData.city.trim()) newErrors.city = "City is required.";
    if (!formData.companyDetails.trim()) newErrors.companyDetails = "Company Details are required.";
    if (!formData.contactPerson.trim()) newErrors.contactPerson = "Contact Person is required.";
    // if (!formData.contactNo.trim()) newErrors.contactNo = "Contact Number is required.";
    if (!formData.contactNo.trim()) {
      newErrors.contactNo = "Contact Number is required.";
    } else if (!/^\d{10}$/.test(formData.contactNo)) {
      newErrors.contactNo = "Enter a valid 10-digit number without letters or symbols.";
    }
    if (!formData.emailId.trim()) newErrors.emailId = "Email ID is required.";
    if (!formData.password) newErrors.password = "Password is required.";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match.";
    if (!formData.employees) newErrors.employees = "Number of employees is required.";
    if (!isChecked) newErrors.checkbox = "You must accept the terms and conditions.";
    setErrors(newErrors);
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) return;

    try {
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/employer/employerData`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        navigate("/thankyouemployer");
      } else {
        alert("Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="form-wrapperr">
      <div className="form-container">
        <h2 className="form-title">Get Onboard!</h2>
        <form onSubmit={handleSubmit}>
          {/* Company Name */}
          <div className="form-group">
            <label>Company Name*</label>
            <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} />
            {isSubmitted && errors.companyName && <p className="errorr">{errors.companyName}</p>}
          </div>

          {/* Company URL */}
          <div className="form-group">
            <label>Company URL*</label>
            <input type="text" name="companyUrl" value={formData.companyUrl} onChange={handleChange} />
            {isSubmitted && errors.companyUrl && <p className="errorr">{errors.companyUrl}</p>}
          </div>

          {/* Address Section */}
          <div className="form-group row">
            <div>
              <label>Country*</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} />
              {isSubmitted && errors.country && <p className="errorr">{errors.country}</p>}
            </div>
            <div>
              <label>State*</label>
              {/* <input type="text" name="state" value={formData.state} onChange={handleChange} /> */}
              <select name="state" id="state" value={formData.state} onChange={handleChange} required>
                <option value="">Select State</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
                <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                <option value="Assam">Assam</option>
                <option value="Bihar">Bihar</option>
                <option value="Chhattisgarh">Chhattisgarh</option>
                <option value="Goa">Goa</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Haryana">Haryana</option>
                <option value="Himachal Pradesh">Himachal Pradesh</option>
                <option value="Jharkhand">Jharkhand</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Kerala">Kerala</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Manipur">Manipur</option>
                <option value="Meghalaya">Meghalaya</option>
                <option value="Mizoram">Mizoram</option>
                <option value="Nagaland">Nagaland</option>
                <option value="Odisha">Odisha</option>
                <option value="Punjab">Punjab</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Sikkim">Sikkim</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Telangana">Telangana</option>
                <option value="Tripura">Tripura</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Uttarakhand">Uttarakhand</option>
                <option value="West Bengal">West Bengal</option>
                <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                <option value="Chandigarh">Chandigarh</option>
                <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                <option value="Delhi">Delhi</option>
                <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                <option value="Ladakh">Ladakh</option>
                <option value="Lakshadweep">Lakshadweep</option>
                <option value="Puducherry">Puducherry</option>
              </select>

              {isSubmitted && errors.state && <p className="errorr">{errors.state}</p>}
            </div>
            <div>
              <label>District*</label>
              <input type="text" name="district" value={formData.district} onChange={handleChange} />
              {isSubmitted && errors.district && <p className="errorr">{errors.district}</p>}
            </div>
          </div>

          {/* City */}
          <div className="form-group" style={{ width: "50%" }}>
            <label>City*</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} />
            {isSubmitted && errors.city && <p className="errorr">{errors.city}</p>}
          </div>

          {/* Company Details */}
          <div className="form-group">
            <label>Company Details*</label>
            <textarea name="companyDetails" value={formData.companyDetails} onChange={handleChange} rows="4" />
            {isSubmitted && errors.companyDetails && <p className="errorr">{errors.companyDetails}</p>}
          </div>

          {/* Contact Person */}
          <div className="form-group">
            <label>Contact Person*</label>
            <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange} />
            {isSubmitted && errors.contactPerson && <p className="errorr">{errors.contactPerson}</p>}
          </div>

          {/* Contact Number */}
          <div className="form-group" style={{ width: "50%" }}>
            <label>Contact Number*</label>
            <input type="tel" name="contactNo" value={formData.contactNo} onChange={handleChange} />
            {isSubmitted && errors.contactNo && <p className="errorr">{errors.contactNo}</p>}
          </div>

          {/* Email ID */}
          <div className="form-group">
            <label>Email ID*</label>
            <input type="email" name="emailId" value={formData.emailId} onChange={handleChange} />
            {isSubmitted && errors.emailId && <p className="errorr">{errors.emailId}</p>}
          </div>

          {/* Password + Confirm */}
          <div className="form-group">
            <label>Password*</label>
            <div style={{position:"relative"}}>
            <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} style={{
                      width: '100%',
                      paddingRight: '30px'  // space for the icon
                    }} />
                     <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer',
                      fontSize: '16px',
                      userSelect: 'none',
                      color: '#888',
                      marginTop:"2px"
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </span>
            </div>
            
            {isSubmitted && errors.password && <p className="errorr">{errors.password}</p>}

            <label>Confirm Password</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
            {isSubmitted && errors.confirmPassword && <p className="errorr">{errors.confirmPassword}</p>}
          </div>

          {/* No. of Employees */}
          <div className="form-group" style={{ width: "50%" }}>
            <label>No. of Employees*</label>
            <input type="number" name="employees" value={formData.employees} onChange={handleChange} />
            {isSubmitted && errors.employees && <p className="errorr">{errors.employees}</p>}
          </div>

          {/* Terms and Conditions */}
          <div className="remember-me">
            <input
              type="checkbox"
              id="checkboxvalidate"
              name="checkboxvalidate"
              checked={isChecked}
              onChange={handleCheckboxChange}
            />
            <label htmlFor="checkboxvalidate">
              I accept the{" "}
              <a style={{ color: "#4272E8", cursor: "pointer" }} onClick={() => navigate("/tncjobseeker")}>
                Terms and Conditions
              </a>
            </label>
            {isSubmitted && errors.checkbox && <p className="errorr">{errors.checkbox}</p>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-button" style={{ width: "50%" }}>
            Register
          </button>
        </form>
      </div>

      {/* Side Image */}
      <img className="image-container" src={imgSrc} alt="Description" />
    </div>
  );
};

export default EmployerForm;
