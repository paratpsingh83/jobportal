import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobAPI } from '../../api/api';
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiEye } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await jobAPI.getAll();
      if (response.success) {
        setJobs(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await jobAPI.delete(id);
        toast.success('Job deleted successfully');
        fetchJobs();
      } catch (error) {
        toast.error('Failed to delete job');
      }
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Jobs</h1>
        <Link to="/jobs/new" className="btn btn-primary">
          <FiPlus /> Create Job
        </Link>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', maxWidth: '400px' }}>
          <FiSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input
            type="text"
            placeholder="Search jobs..."
            className="form-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredJobs.map((job) => (
          <div key={job.jobId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{job.jobTitle}</h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  {job.company?.companyName} • {job.location}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  {job.salaryRangeMin && job.salaryRangeMax && 
                    `$${job.salaryRangeMin} - $${job.salaryRangeMax}`}
                </p>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: job.status === 'OPEN' ? '#d1fae5' : '#fee2e2',
                  color: job.status === 'OPEN' ? '#065f46' : '#991b1b',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  {job.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/jobs/${job.jobId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/jobs/edit/${job.jobId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
                <button onClick={() => handleDelete(job.jobId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No jobs found
        </div>
      )}
    </div>
  );
};

export default JobList;