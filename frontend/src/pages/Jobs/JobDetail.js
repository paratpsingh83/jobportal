import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiEdit, FiArrowLeft } from 'react-icons/fi';

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobAPI.getById(id);
      if (response.success) {
        setJob(response.data);
      }
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!job) return <div>Job not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/jobs" className="btn btn-outline">
          <FiArrowLeft /> Back to Jobs
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>{job.jobTitle}</h1>
            <p style={{ color: '#64748b', fontSize: '1.125rem' }}>
              {job.company?.companyName} • {job.location}
            </p>
          </div>
          <Link to={`/jobs/edit/${id}`} className="btn btn-primary">
            <FiEdit /> Edit
          </Link>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3>Description</h3>
          <p style={{ color: '#64748b', lineHeight: '1.6' }}>{job.jobDescription}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <strong>Job Type:</strong>
            <p>{job.jobType}</p>
          </div>
          <div>
            <strong>Experience Level:</strong>
            <p>{job.experienceLevel || 'N/A'}</p>
          </div>
          <div>
            <strong>Salary Range:</strong>
            <p>
              {job.salaryRangeMin && job.salaryRangeMax
                ? `$${job.salaryRangeMin} - $${job.salaryRangeMax}`
                : 'Not specified'}
            </p>
          </div>
          <div>
            <strong>Status:</strong>
            <p>{job.status}</p>
          </div>
          <div>
            <strong>Remote Option:</strong>
            <p>{job.remoteOption ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <strong>Applications:</strong>
            <p>{job.applicationCount || 0}</p>
          </div>
        </div>

        {job.skillsRequired && job.skillsRequired.length > 0 && (
          <div style={{ marginTop: '1.5rem' }}>
            <strong>Skills Required:</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
              {job.skillsRequired.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    padding: '0.25rem 0.75rem',
                    backgroundColor: '#eff6ff',
                    color: '#2563eb',
                    borderRadius: '9999px',
                    fontSize: '0.875rem'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetail;