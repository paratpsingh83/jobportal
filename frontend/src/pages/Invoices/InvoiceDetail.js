import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { invoiceAPI } from '../../api/api';
import Loading from '../../components/Common/Loading';
import { FiArrowLeft } from 'react-icons/fi';

const InvoiceDetail = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoice();
  }, [id]);

  const fetchInvoice = async () => {
    try {
      const response = await invoiceAPI.getById(id);
      if (response.success) {
        setInvoice(response.data);
      }
    } catch (error) {
      console.error('Error fetching invoice:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!invoice) return <div>Invoice not found</div>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/invoices" className="btn btn-outline">
          <FiArrowLeft /> Back to Invoices
        </Link>
      </div>

      <div className="card">
        <h1 style={{ marginBottom: '1.5rem' }}>Invoice #{invoice.invoiceNumber}</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <strong>Status:</strong>
            <p>{invoice.status}</p>
          </div>
          <div>
            <strong>Total Amount:</strong>
            <p>${invoice.totalAmount?.toLocaleString()}</p>
          </div>
          <div>
            <strong>Due Date:</strong>
            <p>{new Date(invoice.dueDate).toLocaleDateString()}</p>
          </div>
          <div>
            <strong>Placement:</strong>
            <p>{invoice.placement?.application?.job?.jobTitle}</p>
          </div>
        </div>

        {invoice.items && invoice.items.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Invoice Items</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Description</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right' }}>Quantity</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right' }}>Unit Price</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '0.75rem' }}>{item.description}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>{item.quantity}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>${item.unitPrice?.toLocaleString()}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>${(item.quantity * item.unitPrice)?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvoiceDetail;