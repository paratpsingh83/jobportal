import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiLayout, FiBriefcase, FiFileText, FiBox, 
  FiCalendar, FiUsers, FiTrendingUp, FiDollarSign,
  FiClock, FiAward, FiBell, FiSettings, FiUpload
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiLayout },
    { path: '/jobs', label: 'Jobs', icon: FiBriefcase },
    { path: '/applications', label: 'Applications', icon: FiFileText },
    { path: '/companies', label: 'Companies', icon: FiBox },
    { path: '/interviews', label: 'Interviews', icon: FiCalendar },
    { path: '/placements', label: 'Placements', icon: FiTrendingUp },
    { path: '/invoices', label: 'Invoices', icon: FiFileText },
    { path: '/payments', label: 'Payments', icon: FiDollarSign },
    { path: '/timesheets', label: 'Timesheets', icon: FiClock },
    { path: '/documents', label: 'Documents', icon: FiUpload },
    { path: '/skills', label: 'Skills', icon: FiAward },
    { path: '/user-skills', label: 'My Skills', icon: FiAward },
    { path: '/notifications', label: 'Notifications', icon: FiBell },
    { path: '/users', label: 'Users', icon: FiUsers },
    { path: '/admin', label: 'Admin', icon: FiSettings },
  ];

  return (
    <aside style={{
      width: '250px',
      backgroundColor: '#ffffff',
      minHeight: 'calc(100vh - 80px)',
      padding: '1.5rem',
      boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
    }}>
      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                          location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                marginBottom: '0.5rem',
                borderRadius: '0.375rem',
                textDecoration: 'none',
                color: isActive ? '#2563eb' : '#64748b',
                backgroundColor: isActive ? '#eff6ff' : 'transparent',
                fontWeight: isActive ? '600' : '400',
                transition: 'all 0.2s'
              }}
            >
              <Icon /> {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;