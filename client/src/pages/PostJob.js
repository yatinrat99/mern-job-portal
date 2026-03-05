import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const PostJob = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    skills: '',
    category: 'IT & Software',
    jobType: 'Full-time',
    experienceLevel: 'Entry Level',
    salaryMin: '',
    salaryMax: '',
    location: '',
    remote: false,
    companyWebsite: '',
    numberOfOpenings: 1,
    applicationDeadline: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        title: form.title,
        description: form.description,
        requirements: form.requirements,
        responsibilities: form.responsibilities,
        skills: form.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        category: form.category,
        jobType: form.jobType,
        experienceLevel: form.experienceLevel,
        salary: {
          min: Number(form.salaryMin),
          max: Number(form.salaryMax),
          currency: 'USD',
        },
        location: form.location,
        remote: Boolean(form.remote),
        companyName: user?.companyName || 'Company',
        companyWebsite: form.companyWebsite,
        numberOfOpenings: Number(form.numberOfOpenings || 1),
        applicationDeadline: form.applicationDeadline || undefined,
      };

      await axios.post('/api/jobs', payload);
      setSuccess('Job posted successfully. It will be visible after admin approval.');
      setTimeout(() => navigate('/employer/dashboard'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>Post a Job</h3>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={submit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Job Title</label>
              <input name="title" value={form.title} onChange={onChange} required />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={onChange} required />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={onChange}>
                <option>IT & Software</option>
                <option>Marketing</option>
                <option>Finance</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Engineering</option>
                <option>Sales</option>
                <option>Customer Service</option>
                <option>Human Resources</option>
                <option>Design</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Job Type</label>
              <select name="jobType" value={form.jobType} onChange={onChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
                <option>Freelance</option>
              </select>
            </div>

            <div className="form-group">
              <label>Experience Level</label>
              <select name="experienceLevel" value={form.experienceLevel} onChange={onChange}>
                <option>Entry Level</option>
                <option>Mid Level</option>
                <option>Senior Level</option>
                <option>Executive</option>
              </select>
            </div>

            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input name="skills" value={form.skills} onChange={onChange} placeholder="react,node,mongodb" />
            </div>

            <div className="form-group">
              <label>Salary Min</label>
              <input name="salaryMin" type="number" value={form.salaryMin} onChange={onChange} required />
            </div>

            <div className="form-group">
              <label>Salary Max</label>
              <input name="salaryMax" type="number" value={form.salaryMax} onChange={onChange} required />
            </div>

            <div className="form-group">
              <label>Openings</label>
              <input name="numberOfOpenings" type="number" value={form.numberOfOpenings} onChange={onChange} min="1" />
            </div>

            <div className="form-group">
              <label>Company Website (optional)</label>
              <input name="companyWebsite" value={form.companyWebsite} onChange={onChange} placeholder="https://..." />
            </div>

            <div className="form-group">
              <label>Application Deadline (optional)</label>
              <input name="applicationDeadline" type="date" value={form.applicationDeadline} onChange={onChange} />
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input name="remote" type="checkbox" checked={form.remote} onChange={onChange} />
              <label style={{ marginBottom: 0 }}>Remote</label>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={onChange} required />
          </div>

          <div className="form-group">
            <label>Requirements</label>
            <textarea name="requirements" value={form.requirements} onChange={onChange} required />
          </div>

          <div className="form-group">
            <label>Responsibilities (optional)</label>
            <textarea name="responsibilities" value={form.responsibilities} onChange={onChange} />
          </div>

          <button className="btn btn-success" type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
