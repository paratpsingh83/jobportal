import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { companyAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';

const CompanyDetail = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompany();
    fetchCompanyJobs();
  }, [id]);

  const fetchCompany = async () => {
    try {
      const response = await companyAPI.getById(id);
      if (response.success) {
        setCompany(response.data);
      }
    } catch (error) {
      console.error('Error fetching company:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCompanyJobs = async () => {
    try {
      const response = await companyAPI.getCompanyJobs(id);
      if (response.success) {
        setJobs(response.data);
      }
    } catch (error) {
      console.error('Error fetching company jobs:', error);
    }
  };

  if (loading) return <Loading />;
  if (!company) return <div>Company not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/companies" className="btn btn-outline">
          <FiArrowLeft /> Back to Companies
        </Link>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>{company.companyName}</h1>
            <p style={{ color: '#64748b' }}>{company.industry} • {company.location}</p>
          </div>
          <Link to={`/companies/edit/${id}`} className="btn btn-primary">
            <FiEdit /> Edit
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {company.website && (
            <div>
              <strong>Website:</strong>
              <p>
                <a href={company.website} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>
                  {company.website}
                </a>
              </p>
            </div>
          )}
          {company.email && (
            <div>
              <strong>Email:</strong>
              <p>{company.email}</p>
            </div>
          )}
          {company.phone && (
            <div>
              <strong>Phone:</strong>
              <p>{company.phone}</p>
            </div>
          )}
        </div>

        {company.description && (
          <div style={{ marginTop: '1.5rem' }}>
            <strong>Description:</strong>
            <p style={{ color: '#64748b', marginTop: '0.5rem', lineHeight: '1.6' }}>
              {company.description}
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Company Jobs ({jobs.length})</h3>
        {jobs.length > 0 ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {jobs.map((job) => (
              <div key={job.jobId} style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.375rem' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>{job.jobTitle}</h4>
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                  {job.location} • {job.jobType} • Status: {job.status}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#64748b' }}>No jobs posted by this company</p>
        )}
      </div>
    </div>
  );
};

export default CompanyDetail;