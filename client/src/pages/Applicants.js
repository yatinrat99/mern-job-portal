import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const Applicants = () => {
  const { id } = useParams(); // job id

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchApplicants = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`/api/applications/job/${id}`);
      setApplications(res.data.applications || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applicants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (appId, status) => {
    setError('');
    setSuccess('');
    try {
      await axios.put(`/api/applications/${appId}/status`, { status });
      setSuccess('Application status updated.');
      fetchApplicants();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Applicants</h3>
          <Link to="/employer/dashboard" className="btn btn-secondary">
            Back
          </Link>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <p>Loading...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="info-message">No applicants yet.</div>
        ) : (
          <div className="grid grid-2">
            {applications.map((app) => (
              <div key={app._id} className="card">
                <div className="card-header">
                  <h3 style={{ marginBottom: 6 }}>{app.applicant?.name}</h3>
                  <div style={{ color: '#666' }}>{app.applicant?.email}</div>
                </div>

                <div style={{ color: '#555', marginBottom: 8 }}>
                  <strong>Skills:</strong> {(app.applicant?.skills || []).join(', ') || '—'}
                </div>

                <div style={{ color: '#555', marginBottom: 8 }}>
                  <strong>Experience:</strong> {app.applicant?.experience ?? 0} years
                </div>

                <div style={{ marginBottom: 8 }}>
                  <strong>Status:</strong>{' '}
                  <span className="badge badge-secondary">{app.status}</span>
                </div>

                {app.resume && (
                  <div style={{ marginBottom: 10 }}>
                    <a href={app.resume} target="_blank" rel="noreferrer">
                      View Resume
                    </a>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary" onClick={() => updateStatus(app._id, 'reviewing')}>
                    Mark Reviewing
                  </button>
                  <button className="btn btn-primary" onClick={() => updateStatus(app._id, 'shortlisted')}>
                    Shortlist
                  </button>
                  <button className="btn btn-danger" onClick={() => updateStatus(app._id, 'rejected')}>
                    Reject
                  </button>
                  <button className="btn btn-success" onClick={() => updateStatus(app._id, 'accepted')}>
                    Accept
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Applicants;
