import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./styles/EditJob.css"

const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;

const EditJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: '',
    companyName: '',
    location: '',
    salary: '',
    experience: '',
    status: ''
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch existing job data
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/jobDetails/${jobId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Failed to fetch job details');
        }

        setFormData({
          role: data.role || '',
          companyName: data.companyName || '',
          location: data.location || '',
          salary: data.salary || '',
          experience: data.experience || '',
          status: data.status || ''
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${BACKEND_LOCAL_URL}/api/jobs/${jobId}/update`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to update job');
      }

      alert('Job updated successfully');
      navigate('/employer-dashboard'); // or wherever you want to go
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading job data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="edit-job-container">
      <h2>Edit Job</h2>
      <form onSubmit={handleSubmit} className="edit-job-form">
        <label>
          Role:
          <input type="text" name="role" value={formData.role} onChange={handleChange} required />
        </label>

        <label>
          Company Name:
          <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required />
        </label>

        <label>
          Location:
          <input type="text" name="location" value={formData.location} onChange={handleChange} required />
        </label>

        <label>
          Salary:
          <input type="text" name="salary" value={formData.salary} onChange={handleChange} />
        </label>

        <label>
          Experience:
          <input type="text" name="experience" value={formData.experience} onChange={handleChange} />
        </label>

        <label>
          Status:
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="">Select status</option>
            <option value="active">Active</option>
            <option value="hold">Hold</option>
          </select>
        </label>

        <button type="submit">Update Job</button>
      </form>
    </div>
  );
};

export default EditJob;
