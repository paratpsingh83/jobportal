import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await userAPI.getProfile(id);
      if (response.success) {
        setUser(response.data);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>User Profile</h1>
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h2>{user.firstName} {user.lastName}</h2>
          <p style={{ color: '#64748b' }}>{user.email}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <strong>Username:</strong>
            <p>{user.username}</p>
          </div>
          <div>
            <strong>Role:</strong>
            <p>{user.role}</p>
          </div>
          {user.phone && (
            <div>
              <strong>Phone:</strong>
              <p>{user.phone}</p>
            </div>
          )}
          {user.address && (
            <div>
              <strong>Address:</strong>
              <p>{user.address}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;