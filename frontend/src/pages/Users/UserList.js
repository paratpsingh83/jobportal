import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { userAPI } from '../../api/api';
import { FiUser, FiMail, FiPhone, FiPlus } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getAll();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Users</h1>
        <Link to="/users/new" className="btn btn-primary">
          <FiPlus /> Add User
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {users.map((user) => (
          <div key={user.userId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  {user.firstName} {user.lastName}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiMail /> {user.email}
                </p>
                {user.phone && (
                  <p style={{ color: '#64748b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FiPhone /> {user.phone}
                  </p>
                )}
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
                  {user.role}
                </span>
              </div>
              <Link to={`/profile/${user.userId}`} className="btn btn-outline">
                <FiUser /> View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No users found
        </div>
      )}
    </div>
  );
};

export default UserList;