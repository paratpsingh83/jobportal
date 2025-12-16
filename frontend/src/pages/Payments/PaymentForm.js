import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { paymentAPI, invoiceAPI } from '../../api/api';
import { toast } from 'react-toastify';
import Loading from '../../components/Common/Loading';

const PaymentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const [formData, setFormData] = useState({
    invoiceId: '',
    amount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'BANK_TRANSFER',
    transactionId: '',
    status: 'COMPLETED',
    notes: '',
  });

  useEffect(() => {
    fetchInvoices();
    if (id) {
      fetchPayment();
    }
  }, [id]);

  const fetchInvoices = async () => {
    try {
      const response = await invoiceAPI.getAll();
      if (response.success) {
        setInvoices(response.data.filter(inv => inv.status !== 'PAID'));
      }
    } catch (error) {
      toast.error('Failed to fetch invoices');
    }
  };

  const fetchPayment = async () => {
    try {
      const response = await paymentAPI.getById(id);
      if (response.success) {
        const payment = response.data;
        setFormData({
          invoiceId: payment.invoice?.invoiceId || '',
          amount: payment.amount || '',
          paymentDate: payment.paymentDate ? payment.paymentDate.split('T')[0] : '',
          paymentMethod: payment.paymentMethod || 'BANK_TRANSFER',
          transactionId: payment.transactionId || '',
          status: payment.status || 'COMPLETED',
          notes: payment.notes || '',
        });
      }
    } catch (error) {
      toast.error('Failed to fetch payment');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const submitData = {
        ...formData,
        invoiceId: parseInt(formData.invoiceId),
        amount: parseFloat(formData.amount),
      };

      if (id) {
        await paymentAPI.update(id, submitData);
        toast.success('Payment updated successfully');
      } else {
        await paymentAPI.create(submitData);
        toast.success('Payment recorded successfully');
      }
      navigate('/payments');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>{id ? 'Edit Payment' : 'Record Payment'}</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Invoice</label>
            <select
              name="invoiceId"
              className="form-input"
              value={formData.invoiceId}
              onChange={handleChange}
              required
            >
              <option value="">Select Invoice</option>
              {invoices.map((invoice) => (
                <option key={invoice.invoiceId} value={invoice.invoiceId}>
                  Invoice #{invoice.invoiceNumber} - ${invoice.totalAmount?.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Amount</label>
              <input
                type="number"
                name="amount"
                className="form-input"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payment Date</label>
              <input
                type="date"
                name="paymentDate"
                className="form-input"
                value={formData.paymentDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                name="paymentMethod"
                className="form-input"
                value={formData.paymentMethod}
                onChange={handleChange}
                required
              >
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="CREDIT_CARD">Credit Card</option>
                <option value="DEBIT_CARD">Debit Card</option>
                <option value="CASH">Cash</option>
                <option value="CHECK">Check</option>
                <option value="PAYPAL">PayPal</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="form-input"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="PENDING">Pending</option>
                <option value="COMPLETED">Completed</option>
                <option value="FAILED">Failed</option>
                <option value="REFUNDED">Refunded</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Transaction ID</label>
            <input
              type="text"
              name="transactionId"
              className="form-input"
              value={formData.transactionId}
              onChange={handleChange}
              placeholder="Transaction reference number"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              name="notes"
              className="form-input"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Additional payment notes"
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : id ? 'Update' : 'Record Payment'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/payments')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;