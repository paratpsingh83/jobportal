import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ApplicationDetail = () => {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    try {
      const response = await applicationAPI.getById(id);
      if (response.success) {
        setApplication(response.data);
        setStatus(response.data.status);
      }
    } catch (error) {
      console.error('Error fetching application:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      await applicationAPI.updateStatus(id, { status });
      toast.success('Application status updated successfully');
      fetchApplication();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) return <Loading />;
  if (!application) return <div>Application not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/applications" className="btn btn-outline">
          <FiArrowLeft /> Back to Applications
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>
              Application #{application.applicationId}
            </h1>
            <p style={{ color: '#64748b' }}>
              {application.user?.firstName} {application.user?.lastName}
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div>
            <strong>Job:</strong>
            <p>{application.job?.jobTitle}</p>
          </div>
          <div>
            <strong>Company:</strong>
            <p>{application.job?.company?.companyName}</p>
          </div>
          <div>
            <strong>Applied Date:</strong>
            <p>{new Date(application.appliedDate).toLocaleDateString()}</p>
          </div>
          <div>
            <strong>Current Status:</strong>
            <p>{application.status}</p>
          </div>
        </div>

        {application.coverLetter && (
          <div style={{ marginBottom: '1.5rem' }}>
            <strong>Cover Letter:</strong>
            <p style={{ color: '#64748b', marginTop: '0.5rem', lineHeight: '1.6' }}>
              {application.coverLetter}
            </p>
          </div>
        )}

        <div className="card" style={{ backgroundColor: '#f8fafc' }}>
          <h3 style={{ marginBottom: '1rem' }}>Update Status</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
            <div style={{ flex: 1 }}>
              <label className="form-label">New Status</label>
              <select
                className="form-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="PENDING">Pending</option>
                <option value="REVIEWED">Reviewed</option>
                <option value="SHORTLISTED">Shortlisted</option>
                <option value="REJECTED">Rejected</option>
                <option value="ACCEPTED">Accepted</option>
              </select>
            </div>
            <button onClick={handleStatusUpdate} className="btn btn-primary">
              Update Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;