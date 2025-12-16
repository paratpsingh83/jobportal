import React, { useState, useEffect } from 'react';
import { notificationAPI } from '../../api/api';
import { FiBell, FiCheck, FiTrash2 } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, [showUnreadOnly]);

  const fetchNotifications = async () => {
    try {
      const response = showUnreadOnly 
        ? await notificationAPI.getUnread()
        : await notificationAPI.getAll();
      if (response.success) {
        setNotifications(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await notificationAPI.markAsRead(id);
      toast.success('Notification marked as read');
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to mark notification as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      toast.success('All notifications marked as read');
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to mark all as read');
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationAPI.delete(id);
      toast.success('Notification deleted');
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to delete notification');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Notifications</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => setShowUnreadOnly(!showUnreadOnly)} className="btn btn-outline">
            {showUnreadOnly ? 'Show All' : 'Show Unread Only'}
          </button>
          {!showUnreadOnly && (
            <button onClick={handleMarkAllAsRead} className="btn btn-primary">
              <FiCheck /> Mark All as Read
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {notifications.map((notification) => (
          <div 
            key={notification.notificationId} 
            className="card"
            style={{
              backgroundColor: notification.read ? '#ffffff' : '#eff6ff',
              borderLeft: notification.read ? 'none' : '4px solid #2563eb'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {!notification.read && (
                    <span style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#2563eb'
                    }}></span>
                  )}
                  <h3 style={{ marginBottom: 0 }}>{notification.title}</h3>
                </div>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  {notification.message}
                </p>
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                  {new Date(notification.createdAt).toLocaleString()}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {!notification.read && (
                  <button onClick={() => handleMarkAsRead(notification.notificationId)} className="btn btn-success">
                    <FiCheck />
                  </button>
                )}
                <button onClick={() => handleDelete(notification.notificationId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {notifications.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No notifications found
        </div>
      )}
    </div>
  );
};

export default NotificationList;