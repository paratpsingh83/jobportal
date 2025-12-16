import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { invoiceAPI } from '../../api/api';
import { FiPlus, FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchInvoices();
  }, [filterStatus]);

  const fetchInvoices = async () => {
    try {
      const response = filterStatus 
        ? await invoiceAPI.getByStatus(filterStatus)
        : await invoiceAPI.getAll();
      if (response.success) {
        setInvoices(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch invoices');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await invoiceAPI.delete(id);
        toast.success('Invoice deleted successfully');
        fetchInvoices();
      } catch (error) {
        toast.error('Failed to delete invoice');
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      DRAFT: '#64748b',
      SENT: '#3b82f6',
      PAID: '#10b981',
      OVERDUE: '#ef4444',
    };
    return colors[status] || '#64748b';
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Invoices</h1>
        <Link to="/invoices/new" className="btn btn-primary">
          <FiPlus /> Create Invoice
        </Link>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <select
          className="form-input"
          style={{ maxWidth: '200px' }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="DRAFT">Draft</option>
          <option value="SENT">Sent</option>
          <option value="PAID">Paid</option>
          <option value="OVERDUE">Overdue</option>
        </select>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {invoices.map((invoice) => (
          <div key={invoice.invoiceId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  Invoice #{invoice.invoiceNumber}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Placement: {invoice.placement?.application?.job?.jobTitle}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Amount: ${invoice.totalAmount?.toLocaleString()}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Due Date: {new Date(invoice.dueDate).toLocaleDateString()}
                </p>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: `${getStatusColor(invoice.status)}20`,
                  color: getStatusColor(invoice.status),
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  {invoice.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/invoices/${invoice.invoiceId}`} className="btn btn-outline">
                  <FiEye />
                </Link>
                <Link to={`/invoices/edit/${invoice.invoiceId}`} className="btn btn-outline">
                  <FiEdit />
                </Link>
                <button onClick={() => handleDelete(invoice.invoiceId)} className="btn btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoiceList;