import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { timesheetAPI, placementAPI } from '../../api/api';
import { toast } from 'react-toastify';
import Loading from '../../components/Common/Loading';

const TimesheetForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [placements, setPlacements] = useState([]);
  const [formData, setFormData] = useState({
    placementId: '',
    weekStartDate: '',
    status: 'DRAFT',
    entries: [{ date: '', hours: 0, description: '' }],
  });

  useEffect(() => {
    fetchPlacements();
    if (id) {
      fetchTimesheet();
    }
  }, [id]);

  const fetchPlacements = async () => {
    try {
      const response = await placementAPI.getAll();
      if (response.success) {
        setPlacements(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch placements');
    }
  };

  const fetchTimesheet = async () => {
    try {
      const response = await timesheetAPI.getById(id);
      if (response.success) {
        const timesheet = response.data;
        setFormData({
          placementId: timesheet.placement?.placementId || '',
          weekStartDate: timesheet.weekStartDate ? timesheet.weekStartDate.split('T')[0] : '',
          status: timesheet.status || 'DRAFT',
          entries: timesheet.entries && timesheet.entries.length > 0
            ? timesheet.entries.map(entry => ({
                date: entry.date ? entry.date.split('T')[0] : '',
                hours: entry.hours || 0,
                description: entry.description || '',
              }))
            : [{ date: '', hours: 0, description: '' }],
        });
      }
    } catch (error) {
      toast.error('Failed to fetch timesheet');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEntryChange = (index, field, value) => {
    const newEntries = [...formData.entries];
    newEntries[index][field] = field === 'hours' ? parseFloat(value) || 0 : value;
    setFormData({ ...formData, entries: newEntries });
  };

  const addEntry = () => {
    setFormData({
      ...formData,
      entries: [...formData.entries, { date: '', hours: 0, description: '' }],
    });
  };

  const removeEntry = (index) => {
    const newEntries = formData.entries.filter((_, i) => i !== index);
    setFormData({ ...formData, entries: newEntries });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const submitData = {
        ...formData,
        placementId: parseInt(formData.placementId),
        entries: formData.entries.map(entry => ({
          date: entry.date,
          hours: entry.hours,
          description: entry.description,
        })),
      };

      if (id) {
        await timesheetAPI.update(id, submitData);
        toast.success('Timesheet updated successfully');
      } else {
        await timesheetAPI.create(submitData);
        toast.success('Timesheet created successfully');
      }
      navigate('/timesheets');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save timesheet');
    } finally {
      setLoading(false);
    }
  };

  const totalHours = formData.entries.reduce((sum, entry) => sum + (entry.hours || 0), 0);

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>{id ? 'Edit Timesheet' : 'Create Timesheet'}</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Placement</label>
              <select
                name="placementId"
                className="form-input"
                value={formData.placementId}
                onChange={handleChange}
                required
              >
                <option value="">Select Placement</option>
                {placements.map((placement) => (
                  <option key={placement.placementId} value={placement.placementId}>
                    {placement.application?.user?.firstName} {placement.application?.user?.lastName} - {placement.application?.job?.jobTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Week Start Date</label>
              <input
                type="date"
                name="weekStartDate"
                className="form-input"
                value={formData.weekStartDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-input"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="DRAFT">Draft</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3>Timesheet Entries</h3>
              <button type="button" onClick={addEntry} className="btn btn-outline">
                Add Entry
              </button>
            </div>

            {formData.entries.map((entry, index) => (
              <div key={index} style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr 2fr auto', 
                gap: '1rem', 
                marginBottom: '1rem', 
                padding: '1rem',
                backgroundColor: '#f8fafc',
                borderRadius: '0.375rem',
                alignItems: 'end'
              }}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={entry.date}
                    onChange={(e) => handleEntryChange(index, 'date', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Hours</label>
                  <input
                    type="number"
                    className="form-input"
                    value={entry.hours}
                    onChange={(e) => handleEntryChange(index, 'hours', e.target.value)}
                    min="0"
                    max="24"
                    step="0.25"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    className="form-input"
                    value={entry.description}
                    onChange={(e) => handleEntryChange(index, 'description', e.target.value)}
                    placeholder="Work description"
                  />
                </div>
                {formData.entries.length > 1 && (
                  <button type="button" onClick={() => removeEntry(index)} className="btn btn-danger">
                    Remove
                  </button>
                )}
              </div>
            ))}

            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.375rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold' }}>
                <span>Total Hours:</span>
                <span>{totalHours.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : id ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/timesheets')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimesheetForm;