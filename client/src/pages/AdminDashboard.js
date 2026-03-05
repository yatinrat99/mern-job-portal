import { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [aRes, uRes, jRes] = await Promise.all([
        axios.get('/api/admin/analytics'),
        axios.get('/api/admin/users', { params: { page: 1, limit: 20 } }),
        axios.get('/api/admin/jobs', { params: { page: 1, limit: 20 } }),
      ]);

      setAnalytics(aRes.data.analytics);
      setUsers(uRes.data.users || []);
      setJobs(jRes.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const toggleBlock = async (userId) => {
    setError('');
    setSuccess('');
    try {
      await axios.put(`/api/admin/users/${userId}/block`);
      setSuccess('User updated successfully.');
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    }
  };

  const deleteUser = async (userId) => {
    const ok = window.confirm('Delete this user?');
    if (!ok) return;

    setError('');
    setSuccess('');
    try {
      await axios.delete(`/api/admin/users/${userId}`);
      setSuccess('User deleted successfully.');
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const setJobApproval = async (jobId, isApproved) => {
    setError('');
    setSuccess('');
    try {
      await axios.put(`/api/admin/jobs/${jobId}/approve`, { isApproved });
      setSuccess(`Job ${isApproved ? 'approved' : 'rejected'} successfully.`);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update job');
    }
  };

  const deleteJob = async (jobId) => {
    const ok = window.confirm('Delete this job posting?');
    if (!ok) return;

    setError('');
    setSuccess('');
    try {
      await axios.delete(`/api/admin/jobs/${jobId}`);
      setSuccess('Job deleted successfully.');
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete job');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>Admin Dashboard</h3>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {analytics && (
          <div className="grid grid-3">
            <div className="card">
              <div className="card-header">
                <h3>Users</h3>
              </div>
              <div style={{ color: '#555' }}>
                Total: <strong>{analytics.users.total}</strong>
                <br />
                Job Seekers: {analytics.users.jobSeekers}
                <br />
                Employers: {analytics.users.employers}
                <br />
                Blocked: {analytics.users.blocked}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Jobs</h3>
              </div>
              <div style={{ color: '#555' }}>
                Total: <strong>{analytics.jobs.total}</strong>
                <br />
                Active: {analytics.jobs.active}
                <br />
                Pending: {analytics.jobs.pending}
                <br />
                Closed: {analytics.jobs.closed}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Applications</h3>
              </div>
              <div style={{ color: '#555' }}>
                Total: <strong>{analytics.applications.total}</strong>
                <br />
                Pending: {analytics.applications.pending}
                <br />
                Accepted: {analytics.applications.accepted}
                <br />
                Rejected: {analytics.applications.rejected}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Manage Users</h3>
        </div>

        {users.length === 0 ? (
          <div className="info-message">No users found.</div>
        ) : (
          <div className="grid grid-2">
            {users.map((u) => (
              <div className="card" key={u._id}>
                <div className="card-header">
                  <h3 style={{ marginBottom: 6 }}>{u.name}</h3>
                  <div style={{ color: '#666' }}>{u.email}</div>
                </div>

                <div style={{ marginBottom: 10, color: '#555' }}>
                  <strong>Role:</strong> {u.role} •{' '}
                  <span className={u.isBlocked ? 'badge badge-danger' : 'badge badge-success'}>
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary" onClick={() => toggleBlock(u._id)}>
                    {u.isBlocked ? 'Unblock' : 'Block'}
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteUser(u._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Manage Job Postings</h3>
        </div>

        {jobs.length === 0 ? (
          <div className="info-message">No jobs found.</div>
        ) : (
          <div className="grid grid-2">
            {jobs.map((j) => (
              <div className="card" key={j._id}>
                <div className="card-header">
                  <h3 style={{ marginBottom: 6 }}>{j.title}</h3>
                  <div style={{ color: '#666' }}>{j.companyName}</div>
                </div>

                <div style={{ marginBottom: 10, color: '#555' }}>
                  <strong>Approval:</strong>{' '}
                  <span className={j.isApproved ? 'badge badge-success' : 'badge badge-warning'}>
                    {j.isApproved ? 'Approved' : 'Pending'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-success" onClick={() => setJobApproval(j._id, true)}>
                    Approve
                  </button>
                  <button className="btn btn-secondary" onClick={() => setJobApproval(j._id, false)}>
                    Reject
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteJob(j._id)}>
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

export default AdminDashboard;
