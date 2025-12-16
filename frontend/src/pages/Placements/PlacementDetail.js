import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { placementAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';

const PlacementDetail = () => {
  const { id } = useParams();
  const [placement, setPlacement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlacement();
  }, [id]);

  const fetchPlacement = async () => {
    try {
      const response = await placementAPI.getById(id);
      if (response.success) {
        setPlacement(response.data);
      }
    } catch (error) {
      console.error('Error fetching placement:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!placement) return <div>Placement not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/placements" className="btn btn-outline">
          <FiArrowLeft /> Back to Placements
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>Placement Details</h1>
            <p style={{ color: '#64748b' }}>
              {placement.application?.user?.firstName} {placement.application?.user?.lastName}
            </p>
          </div>
          <Link to={`/placements/edit/${id}`} className="btn btn-primary">
            <FiEdit /> Edit
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <strong>Position:</strong>
            <p>{placement.application?.job?.jobTitle}</p>
          </div>
          <div>
            <strong>Company:</strong>
            <p>{placement.application?.job?.company?.companyName}</p>
          </div>
          <div>
            <strong>Start Date:</strong>
            <p>{new Date(placement.startDate).toLocaleDateString()}</p>
          </div>
          {placement.endDate && (
            <div>
              <strong>End Date:</strong>
              <p>{new Date(placement.endDate).toLocaleDateString()}</p>
            </div>
          )}
          {placement.salary && (
            <div>
              <strong>Salary:</strong>
              <p>${placement.salary.toLocaleString()}</p>
            </div>
          )}
          <div>
            <strong>Status:</strong>
            <p>{placement.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementDetail;