import React, { useState, useEffect } from 'react';
import { documentAPI } from '../../api/api';
import { FiUpload, FiTrash2, FiCheck } from 'react-icons/fi';
import Loading from '../../components/Common/Loading';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

const DocumentList = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const { user } = useAuth();
  const [uploadData, setUploadData] = useState({
    file: null,
    documentType: '',
  });

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await documentAPI.getAll();
      if (response.success) {
        setDocuments(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setUploadData({ ...uploadData, file: e.target.files[0] });
  };

  const handleUpload = async () => {
    if (!uploadData.file || !uploadData.documentType) {
      toast.error('Please select a file and document type');
      return;
    }

    setUploading(true);
    try {
      await documentAPI.upload(uploadData.file, user.userId, uploadData.documentType);
      toast.success('Document uploaded successfully');
      setUploadData({ file: null, documentType: '' });
      fetchDocuments();
    } catch (error) {
      toast.error('Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await documentAPI.delete(id);
        toast.success('Document deleted successfully');
        fetchDocuments();
      } catch (error) {
        toast.error('Failed to delete document');
      }
    }
  };

  const handleVerify = async (id) => {
    try {
      await documentAPI.verifyDocument(id);
      toast.success('Document verified successfully');
      fetchDocuments();
    } catch (error) {
      toast.error('Failed to verify document');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Documents</h1>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Upload Document</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
          <div style={{ flex: 1 }}>
            <label className="form-label">File</label>
            <input
              type="file"
              className="form-input"
              onChange={handleFileChange}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label className="form-label">Document Type</label>
            <select
              className="form-input"
              value={uploadData.documentType}
              onChange={(e) => setUploadData({ ...uploadData, documentType: e.target.value })}
            >
              <option value="">Select Type</option>
              <option value="RESUME">Resume</option>
              <option value="CERTIFICATE">Certificate</option>
              <option value="ID">ID</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <button onClick={handleUpload} className="btn btn-primary" disabled={uploading}>
            <FiUpload /> {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {documents.map((doc) => (
          <div key={doc.documentId} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{doc.fileName}</h3>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Type: {doc.documentType} • User: {doc.user?.firstName} {doc.user?.lastName}
                </p>
                <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                  Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                </p>
                {doc.verified ? (
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: '#d1fae5',
                    color: '#065f46',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    Verified
                  </span>
                ) : (
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: '#fef3c7',
                    color: '#92400e',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    Pending Verification
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {!doc.verified && (
                  <button onClick={() => handleVerify(doc.documentId)} className="btn btn-success">
                    <FiCheck /> Verify
                  </button>
                )}
                <button onClick={() => handleDelete(doc.documentId)} className="btn btn-danger">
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

export default DocumentList;