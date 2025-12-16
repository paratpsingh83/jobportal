import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { paymentAPI } from '../../api/api';
import { FiDollarSign, FiPlus, FiEye } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';

const PaymentList = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await paymentAPI.getAll();
      if (response.success) {
        setPayments(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Payments</h1>
        <Link to="/payments/new" className="btn btn-primary">
          <FiPlus /> Record Payment
        </Link>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {payments.map((payment) => (
          <div key={payment.paymentId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>
                  Payment #{payment.paymentId}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Invoice: #{payment.invoice?.invoiceNumber}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiDollarSign /> Amount: ${payment.amount?.toLocaleString()}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Date: {new Date(payment.paymentDate).toLocaleDateString()}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Method: {payment.paymentMethod}
                </p>
                {payment.transactionId && (
                  <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                    Transaction ID: {payment.transactionId}
                  </p>
                )}
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: payment.status === 'COMPLETED' ? '#d1fae5' : '#fee2e2',
                  color: payment.status === 'COMPLETED' ? '#065f46' : '#991b1b',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  marginTop: '0.5rem',
                  display: 'inline-block'
                }}>
                  {payment.status}
                </span>
              </div>
              <Link to={`/payments/${payment.paymentId}`} className="btn btn-outline">
                <FiEye />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {payments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          No payments found
        </div>
      )}
    </div>
  );
};

export default PaymentList;