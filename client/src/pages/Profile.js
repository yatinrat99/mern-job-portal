import { useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [resumeFile, setResumeFile] = useState(null);

  const initialForm = useMemo(
    () => ({
      name: user?.name || '',
      phone: user?.phone || '',
      location: user?.location || '',
      skills: (user?.skills || []).join(', '),
      education: user?.education || '',
      experience: user?.experience ?? 0,
      expectedSalary: user?.expectedSalary || '',
      bio: user?.bio || '',
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.id]
  );

  const [form, setForm] = useState(initialForm);
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/users/profile');
      setProfile(res.data.user);
      setUser(res.data.user);

      setForm({
        name: res.data.user?.name || '',
        phone: res.data.user?.phone || '',
        location: res.data.user?.location || '',
        skills: (res.data.user?.skills || []).join(', '),
        education: res.data.user?.education || '',
        experience: res.data.user?.experience ?? 0,
        expectedSalary: res.data.user?.expectedSalary || '',
        bio: res.data.user?.bio || '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        ...form,
        experience: Number(form.experience || 0),
        expectedSalary: form.expectedSalary ? Number(form.expectedSalary) : undefined,
        skills: form.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const res = await axios.put('/api/users/profile', payload);
      setProfile(res.data.user);
      setUser(res.data.user);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const fd = new FormData();
      fd.append('resume', resumeFile);
      const res = await axios.post('/api/users/upload-resume', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Resume uploaded successfully.');
      setProfile((p) => ({ ...p, resume: res.data.resume }));
      setUser((u) => ({ ...u, resume: res.data.resume }));
      setResumeFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>My Profile</h3>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={saveProfile}>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={onChange} required />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={onChange} placeholder="10-digit phone" />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={onChange} placeholder="City, Country" />
            </div>

            <div className="form-group">
              <label>Experience (years)</label>
              <input name="experience" type="number" value={form.experience} onChange={onChange} min="0" />
            </div>

            <div className="form-group">
              <label>Education</label>
              <input name="education" value={form.education} onChange={onChange} placeholder="e.g. B.Tech CSE" />
            </div>

            <div className="form-group">
              <label>Expected Salary</label>
              <input name="expectedSalary" type="number" value={form.expectedSalary} onChange={onChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input name="skills" value={form.skills} onChange={onChange} placeholder="react, node, mongodb" />
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea name="bio" value={form.bio} onChange={onChange} placeholder="Short summary about you..." />
          </div>

          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Resume</h3>
        </div>

        {profile?.resume ? (
          <div style={{ marginBottom: 12 }}>
            <strong>Current resume:</strong>{' '}
            <a href={profile.resume} target="_blank" rel="noreferrer">
              View PDF
            </a>
          </div>
        ) : (
          <div className="info-message">No resume uploaded yet.</div>
        )}

        <form onSubmit={uploadResume}>
          <div className="form-group">
            <label>Upload new resume (PDF, max 5MB)</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
            />
          </div>

          <button className="btn btn-success" type="submit" disabled={uploading || !resumeFile}>
            {uploading ? 'Uploading...' : 'Upload Resume'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
