import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const statusBadge = (status) => {
  const s = String(status || '').toLowerCase();
  if (s === 'accepted' || s === 'hired') return 'badge badge-success';
  if (s === 'shortlisted' || s === 'reviewing') return 'badge badge-warning';
  if (s === 'rejected') return 'badge badge-danger';
  return 'badge badge-secondary';
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('/api/applications/my-applications');
        setApplications(res.data.applications || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load applications');
      } finally {
        setLoading(false);
      }
    };

    fetchApps();
  }, []);

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>My Applications</h3>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <p>Loading...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="info-message">
            You have not applied to any jobs yet. <Link to="/jobs">Browse jobs</Link>.
          </div>
        ) : (
          <div className="grid grid-2">
            {applications.map((app) => (
              <div key={app._id} className="card">
                <div className="card-header">
                  <h3 style={{ marginBottom: 6 }}>{app.job?.title}</h3>
                  <div style={{ color: '#666' }}>{app.job?.companyName}</div>
                </div>

                <div style={{ marginBottom: 10, color: '#555' }}>
                  <strong>Location:</strong> {app.job?.location}
                </div>

                <div style={{ marginBottom: 10 }}>
                  <strong>Status:</strong>{' '}
                  <span className={statusBadge(app.status)}>{app.status}</span>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {app.job?._id && (
                    <Link to={`/jobs/${app.job._id}`} className="btn btn-secondary">
                      View Job
                    </Link>
                  )}

                  {app.resume && (
                    <a className="btn btn-primary" href={app.resume} target="_blank" rel="noreferrer">
                      View Resume
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
