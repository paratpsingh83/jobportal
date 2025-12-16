import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { placementAPI, applicationAPI } from '../../api/api';
import { toast } from 'react-toastify';
import Loading from '../../components/Common/Loading';

const PlacementForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState({
    applicationId: '',
    startDate: '',
    endDate: '',
    salary: '',
    status: 'ACTIVE',
  });

  useEffect(() => {
    fetchApplications();
    if (id) {
      fetchPlacement();
    }
  }, [id]);

  const fetchApplications = async () => {
    try {
      const response = await applicationAPI.getAll();
      if (response.success) {
        setApplications(response.data.filter(app => app.status === 'ACCEPTED'));
      }
    } catch (error) {
      toast.error('Failed to fetch applications');
    }
  };

  const fetchPlacement = async () => {
    try {
      const response = await placementAPI.getById(id);
      if (response.success) {
        const placement = response.data;
        setFormData({
          applicationId: placement.application?.applicationId || '',
          startDate: placement.startDate ? placement.startDate.split('T')[0] : '',
          endDate: placement.endDate ? placement.endDate.split('T')[0] : '',
          salary: placement.salary || '',
          status: placement.status || 'ACTIVE',
        });
      }
    } catch (error) {
      toast.error('Failed to fetch placement');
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
        salary: parseFloat(formData.salary),
      };

      if (id) {
        await placementAPI.update(id, submitData);
        toast.success('Placement updated successfully');
      } else {
        await placementAPI.create(submitData);
        toast.success('Placement created successfully');
      }
      navigate('/placements');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save placement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>{id ? 'Edit Placement' : 'Create Placement'}</h1>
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
              <label className="form-label">Start Date</label>
              <input
                type="date"
                name="startDate"
                className="form-input"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">End Date (Optional)</label>
              <input
                type="date"
                name="endDate"
                className="form-input"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Salary</label>
              <input
                type="number"
                name="salary"
                className="form-input"
                value={formData.salary}
                onChange={handleChange}
                step="0.01"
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
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
                <option value="TERMINATED">Terminated</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : id ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/placements')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlacementForm;