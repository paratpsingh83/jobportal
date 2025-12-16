import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiDatabase, FiActivity, FiServer } from 'react-icons/fi';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [systemHealth, setSystemHealth] = useState(null);
  const [userActivity, setUserActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [logsRes, healthRes, activityRes] = await Promise.all([
        adminAPI.getAuditLogs(),
        adminAPI.getSystemHealth(),
        adminAPI.getUserActivity(),
      ]);
      
      if (logsRes.success) setAuditLogs(logsRes.data);
      if (healthRes.success) setSystemHealth(healthRes.data);
      if (activityRes.success) setUserActivity(activityRes.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleBackup = async () => {
    try {
      await adminAPI.createBackup();
      toast.success('Backup created successfully');
    } catch (error) {
      toast.error('Failed to create backup');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleBackup} className="btn btn-primary">
          <FiDatabase /> Create Backup
        </button>
      </div>

      {systemHealth && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>System Health</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <strong>Status:</strong>
              <p style={{ color: systemHealth.status === 'UP' ? '#10b981' : '#ef4444' }}>
                {systemHealth.status}
              </p>
            </div>
            <div>
              <strong>Database:</strong>
              <p>{systemHealth.databaseStatus || 'N/A'}</p>
            </div>
            <div>
              <strong>Uptime:</strong>
              <p>{systemHealth.uptime || 'N/A'}</p>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Recent Audit Logs</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {auditLogs.slice(0, 10).map((log, index) => (
              <div key={index} style={{ padding: '0.75rem', borderBottom: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  <strong>{log.action}</strong> - {log.userName}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>User Activity</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {userActivity.slice(0, 10).map((activity, index) => (
              <div key={index} style={{ padding: '0.75rem', borderBottom: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  <strong>{activity.userName}</strong> - {activity.activityType}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;