import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { placementAPI } from '../../api/api';
import { FiPlus, FiEye, FiEdit } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const PlacementList = () => {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlacements();
  }, []);

  const fetchPlacements = async () => {
    try {
      const response = await placementAPI.getAll();
      if (response.success) {
        setPlacements(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch placements');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Placements</h1>
        <Link to="/placements/new" className="btn btn-primary">
          <FiPlus /> Create Placement
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {placements.map((placement) => (
          <div key={placement.placementId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  {placement.application?.user?.firstName} {placement.application?.user?.lastName}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  {placement.application?.job?.jobTitle} at {placement.application?.job?.company?.companyName}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Start Date: {new Date(placement.startDate).toLocaleDateString()}
                </p>
                {placement.salary && (
                  <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                    Salary: ${placement.salary.toLocaleString()}
                  </p>
                )}
                <span
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: '#d1fae5',
                    color: '#065f46',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginTop: '0.5rem',
                    display: 'inline-block'
                  }}
                >
                  {placement.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/placements/${placement.placementId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/placements/edit/${placement.placementId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {placements.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No placements found
        </div>
      )}
    </div>
  );
};

export default PlacementList;