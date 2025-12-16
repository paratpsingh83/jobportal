import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../../api/api';
import StatsCard from '../../components/Dashboard/StatsCard';
import { FiBriefcase, FiUsers, FiTrendingUp, FiDollarSign } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getOverview();
      if (response.success) {
        setOverview(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <StatsCard
          title="Total Jobs"
          value={overview?.totalJobs || 0}
          icon={FiBriefcase}
          color="#2563eb"
        />
        <StatsCard
          title="Active Applications"
          value={overview?.activeApplications || 0}
          icon={FiUsers}
          color="#10b981"
        />
        <StatsCard
          title="Placements"
          value={overview?.totalPlacements || 0}
          icon={FiTrendingUp}
          color="#f59e0b"
        />
        <StatsCard
          title="Revenue"
          value={`$${overview?.totalRevenue?.toLocaleString() || 0}`}
          icon={FiDollarSign}
          color="#8b5cf6"
        />
      </div>
    </div>
  );
};

export default Dashboard;