import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      backgroundColor: '#ffffff',
      padding: '1rem 2rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <Link to="/dashboard" style={{ 
        fontSize: '1.5rem', 
        fontWeight: 'bold', 
        color: '#2563eb',
        textDecoration: 'none'
      }}>
        Job Portal
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to={`/profile/${user?.userId}`} style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          textDecoration: 'none',
          color: '#1e293b'
        }}>
          <FiUser /> {user?.username || user?.email}
        </Link>
        <button onClick={handleLogout} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 1rem',
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          color: '#ef4444'
        }}>
          <FiLogOut /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;