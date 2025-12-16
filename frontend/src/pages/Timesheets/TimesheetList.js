import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { timesheetAPI } from '../../api/api';
import { FiClock, FiCalendar, FiPlus, FiEye, FiEdit } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const TimesheetList = () => {
  const [timesheets, setTimesheets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const fetchTimesheets = async () => {
    try {
      const response = await timesheetAPI.getAll();
      if (response.success) {
        setTimesheets(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch timesheets');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      DRAFT: '#64748b',
      SUBMITTED: '#3b82f6',
      APPROVED: '#10b981',
      REJECTED: '#ef4444',
    };
    return colors[status] || '#64748b';
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Timesheets</h1>
        <Link to="/timesheets/new" className="btn btn-primary">
          <FiPlus /> Create Timesheet
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {timesheets.map((timesheet) => (
          <div key={timesheet.timesheetId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  {timesheet.user?.firstName} {timesheet.user?.lastName}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiCalendar /> Week of {new Date(timesheet.weekStartDate).toLocaleDateString()}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiClock /> Total Hours: {timesheet.totalHours || 0}
                </p>
                {timesheet.placement && (
                  <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                    Placement: {timesheet.placement?.application?.job?.jobTitle}
                  </p>
                )}
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: `${getStatusColor(timesheet.status)}20`,
                  color: getStatusColor(timesheet.status),
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  marginTop: '0.5rem',
                  display: 'inline-block'
                }}>
                  {timesheet.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/timesheets/${timesheet.timesheetId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/timesheets/edit/${timesheet.timesheetId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {timesheets.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No timesheets found
        </div>
      )}
    </div>
  );
};

export default TimesheetList;