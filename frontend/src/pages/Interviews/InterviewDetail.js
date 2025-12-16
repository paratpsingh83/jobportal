import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { interviewAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';

const InterviewDetail = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterview();
  }, [id]);

  const fetchInterview = async () => {
    try {
      const response = await interviewAPI.getById(id);
      if (response.success) {
        setInterview(response.data);
      }
    } catch (error) {
      console.error('Error fetching interview:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!interview) return <div>Interview not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/interviews" className="btn btn-outline">
          <FiArrowLeft /> Back to Interviews
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>Interview Details</h1>
            <p style={{ color: '#64748b' }}>
              {interview.application?.user?.firstName} {interview.application?.user?.lastName}
            </p>
          </div>
          <Link to={`/interviews/edit/${id}`} className="btn btn-primary">
            <FiEdit /> Edit
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <strong>Position:</strong>
            <p>{interview.application?.job?.jobTitle}</p>
          </div>
          <div>
            <strong>Company:</strong>
            <p>{interview.application?.job?.company?.companyName}</p>
          </div>
          <div>
            <strong>Date:</strong>
            <p>{new Date(interview.interviewDate).toLocaleDateString()}</p>
          </div>
          <div>
            <strong>Time:</strong>
            <p>{interview.interviewTime}</p>
          </div>
          <div>
            <strong>Location:</strong>
            <p>{interview.location || 'N/A'}</p>
          </div>
          <div>
            <strong>Status:</strong>
            <p>{interview.status}</p>
          </div>
        </div>

        {interview.notes && (
          <div style={{ marginTop: '1.5rem' }}>
            <strong>Notes:</strong>
            <p style={{ color: '#64748b', marginTop: '0.5rem', lineHeight: '1.6' }}>
              {interview.notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewDetail;