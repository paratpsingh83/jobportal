import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { interviewAPI } from '../../api/api';
import { FiCalendar, FiClock, FiMapPin, FiPlus, FiEye, FiEdit } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const InterviewList = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const response = await interviewAPI.getAll();
      if (response.success) {
        setInterviews(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch interviews');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Interviews</h1>
        <Link to="/interviews/new" className="btn btn-primary">
          <FiPlus /> Schedule Interview
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {interviews.map((interview) => (
          <div key={interview.interviewId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  {interview.application?.user?.firstName} {interview.application?.user?.lastName}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Position: {interview.application?.job?.jobTitle}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Company: {interview.application?.job?.company?.companyName}
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', color: '#64748b', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FiCalendar /> {new Date(interview.interviewDate).toLocaleDateString()}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FiClock /> {interview.interviewTime}
                  </span>
                  {interview.location && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FiMapPin /> {interview.location}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: '#eff6ff',
                    color: '#2563eb',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginTop: '0.5rem',
                    display: 'inline-block'
                  }}
                >
                  {interview.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/interviews/${interview.interviewId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/interviews/edit/${interview.interviewId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {interviews.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No interviews scheduled
        </div>
      )}
    </div>
  );
};

export default InterviewList;