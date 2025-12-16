import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="card" style={{
      borderLeft: `4px solid ${color}`,
      transition: 'transform 0.2s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ color: '#64748b', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
            {title}
          </p>
          <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>
            {value}
          </h3>
        </div>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '0.5rem',
          backgroundColor: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {Icon && <Icon size={30} color={color} />}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;