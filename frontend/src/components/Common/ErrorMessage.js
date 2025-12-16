import React from 'react';

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  
  return (
    <div style={{
      padding: '1rem',
      backgroundColor: '#fee2e2',
      border: '1px solid #fecaca',
      borderRadius: '0.375rem',
      color: '#991b1b',
      marginBottom: '1rem'
    }}>
      {message}
    </div>
  );
};

export default ErrorMessage;