import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const EmployerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/jobs/employer/my-jobs');
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (jobId) => {
    const ok = window.confirm('Delete this job?');
    if (!ok) return;

    setError('');
    setSuccess('');
    try {
      await axios.delete(`/api/jobs/${jobId}`);
      setSuccess('Job deleted successfully.');
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete job');
    }
  };

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Employer Dashboard</h3>
          <Link to="/employer/post-job" className="btn btn-primary">
            Post New Job
          </Link>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <p>Loading...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="info-message">You have not posted any jobs yet.</div>
        ) : (
          <div className="grid grid-2">
            {jobs.map((job) => (
              <div className="card" key={job._id}>
                <div className="card-header">
                  <h3 style={{ marginBottom: 6 }}>{job.title}</h3>
                  <div style={{ color: '#666' }}>{job.companyName}</div>
                </div>

                <div style={{ color: '#555', marginBottom: 8 }}>
                  <strong>Status:</strong>{' '}
                  <span className={job.isApproved ? 'badge badge-success' : 'badge badge-warning'}>
                    {job.isApproved ? 'Approved' : 'Pending approval'}
                  </span>
                </div>

                <div style={{ color: '#555', marginBottom: 8 }}>
                  <strong>Applications:</strong> {job.applicationsCount || 0}
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to={`/employer/jobs/${job._id}/edit`} className="btn btn-secondary">
                    Edit
                  </Link>
                  <Link to={`/employer/jobs/${job._id}/applicants`} className="btn btn-primary">
                    Applicants
                  </Link>
                  <button onClick={() => deleteJob(job._id)} className="btn btn-danger">
                    Delete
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

export default EmployerDashboard;
