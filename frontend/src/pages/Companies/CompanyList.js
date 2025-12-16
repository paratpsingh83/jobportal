import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { companyAPI } from '../../api/api';
import { FiPlus, FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await companyAPI.getAll();
      if (response.success) {
        setCompanies(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch companies');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await companyAPI.delete(id);
        toast.success('Company deleted successfully');
        fetchCompanies();
      } catch (error) {
        toast.error('Failed to delete company');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Companies</h1>
        <Link to="/companies/new" className="btn btn-primary">
          <FiPlus /> Add Company
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {companies.map((company) => (
          <div key={company.companyId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{company.companyName}</h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  {company.industry} • {company.location}
                </p>
                {company.website && (
                  <a href={company.website} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>
                    {company.website}
                  </a>
                )}
                {company.description && (
                  <p style={{ color: '#64748b', marginTop: '0.5rem' }}>{company.description}</p>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/companies/${company.companyId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/companies/edit/${company.companyId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
                <button onClick={() => handleDelete(company.companyId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {companies.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No companies found
        </div>
      )}
    </div>
  );
};

export default CompanyList;