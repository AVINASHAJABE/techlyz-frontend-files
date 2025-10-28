import React, { useState } from 'react';
import './styles/WalkIn.css';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL

const WalkIn = () => {
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    address:'',
    startDate: '',  // Add start date
    endDate: '',    // Add end date
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const categories = [
    'Walk In',
    'Campus'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     setFormData(prev => ({
  //       ...prev,
  //       image: file,
  //       previewImage: URL.createObjectURL(file)
  //     }));
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      // Prepare the data to send (excluding image)
      const payload = {
        category: formData.category,
        title: formData.title,
        description: formData.description,
        startDate: formData.startDate,  // Add start date to payload
        endDate: formData.endDate,  
        address: formData.address 
      };

      const token = localStorage.getItem('employerToken') || sessionStorage.getItem('employerToken');
      const response = await fetch(`${BACKEND_LOCAL_URL}/api/walkin/newsletters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });


      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Success:', result);
      setSubmitSuccess(true);
      
      // Reset form
      setFormData({
        category: '',
        type: 'free',
        title: '',
        description: '',
        startDate: '',  // Reset start date
        endDate: '',  
        address:'' 
      });
    } catch (error) {
      console.error('Error:', error);
      setSubmitError(error.message || 'Failed to submit newsletter');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ... (previous imports remain the same)

return (
    <div className="newsletter-form-container">
      <h2 className="form-title"> Announce Walk In / Campus</h2>
      
      {submitSuccess && (
        <div className="success-message">
          Announcment submitted successfully!
        </div>
      )}
      
      {submitError && (
        <div className="error-message">
          Error: {submitError}
        </div>
      )}
  
      <form onSubmit={handleSubmit} className="newsletter-form">
        {/* Category Dropdown */}
        <div className="form-group" style={{width:"50%"}}>
          <label htmlFor="category" className="form-label">
            Category *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="form-select"
            disabled={isSubmitting}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
  
        
  
        {/* Title */}
        <div className="form-group full-width">
          <label htmlFor="title" className="form-label">
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Kickstart Your Career – 2025 Campus Hiring Drive"
            
            disabled={isSubmitting}
          />
        </div>

        {/* Location */}
        <div className="form-group full-width" style={{width:"50%"}}>
          <label htmlFor="title" className="form-label">
            Address*
          </label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            rows={6}
            className="form-textarea"
            placeholder="Please enter your Address"
            disabled={isSubmitting}
          />
        </div>

        {/* Description */}
        <div className="form-group full-width">
          <label htmlFor="description" className="form-label">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={6}
            className="form-textarea"
            placeholder="Details of Walk In / Campus"
            disabled={isSubmitting}
          />
        </div>

      <div className="announcedates">

        <div className="labeel">
          <label htmlFor="startDate">Start Date:*</label>
          <input 
          type="date"
          id="startDate"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          disabled={isSubmitting}
          />
        </div>

        <div className="labeel">
          <label htmlFor="endDate">End Date:*</label>
          <input 
          type="date"
          id="endDate"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          disabled={isSubmitting}
          
          
          />
        </div>

      </div>
  
        {/* Image Upload */}
        {/* <div className="form-group full-width">
          <label htmlFor="image" className="form-label" style={{marginTop:"50px"}}>
            Upload
          </label>
          <div className="image-upload-container" style={{width:"50%"}}>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                className="file-input"
                disabled={isSubmitting}
              />
              <label htmlFor="image" className="file-input-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 13V19H5V13H3V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V13H19ZM13 13V3H11V13H5L12 20L19 13H13Z" fill="#4A5568"/>
                </svg>
                Choose an image
              </label>
            </div>
            
          </div>
        </div> */}
  
        {/* Submit Button */}
        <div className="form-submit-group">
          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
            style={{width:"20%"}}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : 'Announce'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WalkIn;