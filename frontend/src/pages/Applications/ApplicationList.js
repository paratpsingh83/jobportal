import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applicationAPI } from '../../api/api';
import { FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await applicationAPI.getAll();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await applicationAPI.delete(id);
        toast.success('Application deleted successfully');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#f59e0b',
      REVIEWED: '#3b82f6',
      SHORTLISTED: '#10b981',
      REJECTED: '#ef4444',
      ACCEPTED: '#10b981',
    };
    return colors[status] || '#64748b';
  };

  if (loading) return <Loading />;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Applications</h1>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {applications.map((application) => (
          <div key={application.applicationId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  {application.user?.firstName} {application.user?.lastName}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Applied for: {application.job?.jobTitle}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Company: {application.job?.company?.companyName}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Applied Date: {new Date(application.appliedDate).toLocaleDateString()}
                </p>
                <span
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: `${getStatusColor(application.status)}20`,
                    color: getStatusColor(application.status),
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}
                >
                  {application.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/applications/${application.applicationId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/applications/edit/${application.applicationId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
                <button onClick={() => handleDelete(application.applicationId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {applications.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No applications found
        </div>
      )}
    </div>
  );
};

export default ApplicationList;