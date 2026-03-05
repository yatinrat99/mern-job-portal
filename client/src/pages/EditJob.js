import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`/api/jobs/${id}`);
        const j = res.data.job;
        setForm({
          title: j.title || '',
          description: j.description || '',
          requirements: j.requirements || '',
          responsibilities: j.responsibilities || '',
          skills: (j.skills || []).join(', '),
          category: j.category || 'IT & Software',
          jobType: j.jobType || 'Full-time',
          experienceLevel: j.experienceLevel || 'Entry Level',
          salaryMin: j.salary?.min ?? '',
          salaryMax: j.salary?.max ?? '',
          location: j.location || '',
          remote: Boolean(j.remote),
          companyWebsite: j.companyWebsite || '',
          numberOfOpenings: j.numberOfOpenings ?? 1,
          applicationDeadline: j.applicationDeadline ? String(j.applicationDeadline).slice(0, 10) : '',
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load job');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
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
        companyWebsite: form.companyWebsite,
        numberOfOpenings: Number(form.numberOfOpenings || 1),
        applicationDeadline: form.applicationDeadline || undefined,
      };

      await axios.put(`/api/jobs/${id}`, payload);
      setSuccess('Job updated successfully.');
      setTimeout(() => navigate('/employer/dashboard'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update job');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Edit Job</h3>
          <Link to="/employer/dashboard" className="btn btn-secondary">
            Back
          </Link>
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

          <button className="btn btn-success" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
