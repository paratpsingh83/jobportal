import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { jobAPI, companyAPI } from '../../api/api';
import { toast } from 'react-toastify';
import Loading from '../../components/Common/Loading';

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    companyId: '',
    jobTitle: '',
    jobDescription: '',
    jobType: 'FULL_TIME',
    experienceLevel: '',
    salaryRangeMin: '',
    salaryRangeMax: '',
    location: '',
    remoteOption: false,
    skillsRequired: '',
    status: 'OPEN',
  });

  useEffect(() => {
    fetchCompanies();
    if (id) {
      fetchJob();
    }
  }, [id]);

  const fetchCompanies = async () => {
    try {
      const response = await companyAPI.getAll();
      if (response.success) {
        setCompanies(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch companies');
    }
  };

  const fetchJob = async () => {
    try {
      const response = await jobAPI.getById(id);
      if (response.success) {
        const job = response.data;
        setFormData({
          companyId: job.company?.companyId || '',
          jobTitle: job.jobTitle || '',
          jobDescription: job.jobDescription || '',
          jobType: job.jobType || 'FULL_TIME',
          experienceLevel: job.experienceLevel || '',
          salaryRangeMin: job.salaryRangeMin || '',
          salaryRangeMax: job.salaryRangeMax || '',
          location: job.location || '',
          remoteOption: job.remoteOption || false,
          skillsRequired: Array.isArray(job.skillsRequired) 
            ? job.skillsRequired.join(', ') 
            : job.skillsRequired || '',
          status: job.status || 'OPEN',
        });
      }
    } catch (error) {
      toast.error('Failed to fetch job');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const submitData = {
        ...formData,
        companyId: parseInt(formData.companyId),
        salaryRangeMin: parseFloat(formData.salaryRangeMin),
        salaryRangeMax: parseFloat(formData.salaryRangeMax),
        skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()).filter(s => s),
      };

      if (id) {
        await jobAPI.update(id, submitData);
        toast.success('Job updated successfully');
      } else {
        await jobAPI.create(submitData);
        toast.success('Job created successfully');
      }
      navigate('/jobs');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>{id ? 'Edit Job' : 'Create Job'}</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Company</label>
            <select
              name="companyId"
              className="form-input"
              value={formData.companyId}
              onChange={handleChange}
              required
            >
              <option value="">Select Company</option>
              {companies.map((company) => (
                <option key={company.companyId} value={company.companyId}>
                  {company.companyName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Job Title</label>
            <input
              type="text"
              name="jobTitle"
              className="form-input"
              value={formData.jobTitle}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Job Description</label>
            <textarea
              name="jobDescription"
              className="form-input"
              value={formData.jobDescription}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select
                name="jobType"
                className="form-input"
                value={formData.jobType}
                onChange={handleChange}
                required
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Experience Level</label>
              <input
                type="text"
                name="experienceLevel"
                className="form-input"
                value={formData.experienceLevel}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Min Salary</label>
              <input
                type="number"
                name="salaryRangeMin"
                className="form-input"
                value={formData.salaryRangeMin}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Salary</label>
              <input
                type="number"
                name="salaryRangeMax"
                className="form-input"
                value={formData.salaryRangeMax}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-input"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="form-input"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="OPEN">Open</option>
                <option value="CLOSED">Closed</option>
                <option value="DRAFT">Draft</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills Required (comma separated)</label>
            <input
              type="text"
              name="skillsRequired"
              className="form-input"
              value={formData.skillsRequired}
              onChange={handleChange}
              placeholder="e.g., Java, React, Spring Boot"
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="remoteOption"
                checked={formData.remoteOption}
                onChange={handleChange}
              />
              Remote Option Available
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : id ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/jobs')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;