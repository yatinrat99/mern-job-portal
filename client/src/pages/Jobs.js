import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initial = useMemo(
    () => ({
      keyword: searchParams.get('keyword') || '',
      location: searchParams.get('location') || '',
      skills: searchParams.get('skills') || '',
      minSalary: searchParams.get('minSalary') || '',
      maxSalary: searchParams.get('maxSalary') || '',
      page: Number(searchParams.get('page') || 1),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [filters, setFilters] = useState(initial);
  const [jobs, setJobs] = useState([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = async (nextFilters) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/jobs', {
        params: {
          keyword: nextFilters.keyword || undefined,
          location: nextFilters.location || undefined,
          skills: nextFilters.skills || undefined,
          minSalary: nextFilters.minSalary || undefined,
          maxSalary: nextFilters.maxSalary || undefined,
          page: nextFilters.page || 1,
          limit: 10,
        },
      });

      setJobs(res.data.jobs || []);
      setPages(res.data.pages || 1);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = { ...filters, page: 1 };
    setFilters(next);
    setSearchParams({
      ...Object.fromEntries(Object.entries(next).filter(([, v]) => v !== '' && v !== null)),
      page: '1',
    });
    fetchJobs(next);
  };

  const goToPage = (p) => {
    const next = { ...filters, page: p };
    setFilters(next);
    setSearchParams({
      ...Object.fromEntries(Object.entries(next).filter(([, v]) => v !== '' && v !== null)),
      page: String(p),
    });
    fetchJobs(next);
  };

  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>Browse Jobs</h3>
        </div>

        <form onSubmit={onSubmit} className="grid grid-3" style={{ alignItems: 'end' }}>
          <div className="form-group">
            <label>Keyword</label>
            <input
              name="keyword"
              value={filters.keyword}
              onChange={onChange}
              placeholder="e.g. React, Node, MERN"
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              name="location"
              value={filters.location}
              onChange={onChange}
              placeholder="e.g. New York, Remote"
            />
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={filters.skills}
              onChange={onChange}
              placeholder="e.g. react,node,mongodb"
            />
          </div>

          <div className="form-group">
            <label>Min Salary</label>
            <input
              name="minSalary"
              type="number"
              value={filters.minSalary}
              onChange={onChange}
              placeholder="e.g. 40000"
            />
          </div>

          <div className="form-group">
            <label>Max Salary</label>
            <input
              name="maxSalary"
              type="number"
              value={filters.maxSalary}
              onChange={onChange}
              placeholder="e.g. 120000"
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="info-message">No jobs found. Try different filters.</div>
      ) : (
        <div className="grid grid-2">
          {jobs.map((job) => (
            <div className="card" key={job._id}>
              <div className="card-header">
                <h3 style={{ marginBottom: 6 }}>{job.title}</h3>
                <div style={{ color: '#666' }}>{job.companyName}</div>
              </div>

              <div style={{ color: '#555', marginBottom: 10 }}>
                <strong>Location:</strong> {job.location} {job.remote ? '(Remote)' : ''}
              </div>
              <div style={{ color: '#555', marginBottom: 10 }}>
                <strong>Salary:</strong> {job.salary?.min} - {job.salary?.max} {job.salary?.currency || ''}
              </div>

              <div style={{ marginBottom: 12 }}>
                {(job.skills || []).slice(0, 6).map((s) => (
                  <span key={s} className="badge badge-primary">
                    {s}
                  </span>
                ))}
              </div>

              <Link to={`/jobs/${job._id}`} className="btn btn-secondary">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

      {!loading && pages > 1 && (
        <div className="pagination">
          <button onClick={() => goToPage(Math.max(1, filters.page - 1))} disabled={filters.page <= 1}>
            Prev
          </button>

          <span style={{ color: '#555' }}>
            Page {filters.page} of {pages}
          </span>

          <button onClick={() => goToPage(Math.min(pages, filters.page + 1))} disabled={filters.page >= pages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Jobs;
