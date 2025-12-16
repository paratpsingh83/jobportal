import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { interviewAPI, applicationAPI } from '../../api/api';
import { toast } from 'react-toastify';
import Loading from '../../components/Common/Loading';

const InterviewForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState({
    applicationId: '',
    interviewDate: '',
    interviewTime: '',
    location: '',
    notes: '',
    status: 'SCHEDULED',
  });

  useEffect(() => {
    fetchApplications();
    if (id) {
      fetchInterview();
    }
  }, [id]);

  const fetchApplications = async () => {
    try {
      const response = await applicationAPI.getAll();
      if (response.success) {
        setApplications(response.data.filter(app => app.status === 'SHORTLISTED' || app.status === 'REVIEWED'));
      }
    } catch (error) {
      toast.error('Failed to fetch applications');
    }
  };

  const fetchInterview = async () => {
    try {
      const response = await interviewAPI.getById(id);
      if (response.success) {
        const interview = response.data;
        setFormData({
          applicationId: interview.application?.applicationId || '',
          interviewDate: interview.interviewDate ? interview.interviewDate.split('T')[0] : '',
          interviewTime: interview.interviewTime || '',
          location: interview.location || '',
          notes: interview.notes || '',
          status: interview.status || 'SCHEDULED',
        });
      }
    } catch (error) {
      toast.error('Failed to fetch interview');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const submitData = {
        ...formData,
        applicationId: parseInt(formData.applicationId),
      };

      if (id) {
        await interviewAPI.update(id, submitData);
        toast.success('Interview updated successfully');
      } else {
        await interviewAPI.create(submitData);
        toast.success('Interview scheduled successfully');
      }
      navigate('/interviews');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>{id ? 'Edit Interview' : 'Schedule Interview'}</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Application</label>
            <select
              name="applicationId"
              className="form-input"
              value={formData.applicationId}
              onChange={handleChange}
              required
            >
              <option value="">Select Application</option>
              {applications.map((app) => (
                <option key={app.applicationId} value={app.applicationId}>
                  {app.user?.firstName} {app.user?.lastName} - {app.job?.jobTitle}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Interview Date</label>
              <input
                type="date"
                name="interviewDate"
                className="form-input"
                value={formData.interviewDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Interview Time</label>
              <input
                type="time"
                name="interviewTime"
                className="form-input"
                value={formData.interviewTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              className="form-input"
              value={formData.location}
              onChange={handleChange}
              placeholder="Interview location or video link"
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
              <option value="SCHEDULED">Scheduled</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="RESCHEDULED">Rescheduled</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              name="notes"
              className="form-input"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Additional notes or instructions"
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : id ? 'Update' : 'Schedule'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/interviews')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewForm;