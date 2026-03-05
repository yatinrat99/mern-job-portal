import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import AuthContext from "../context/AuthContext";

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`/api/jobs/${id}`);
        setJob(res.data.job);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load job");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const apply = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const form = new FormData();
      form.append("jobId", id);
      form.append("coverLetter", coverLetter);
      if (resumeFile) {
        form.append("resume", resumeFile);
      }

      await axios.post("/api/applications", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("Application submitted successfully.");
      setCoverLetter("");
      setResumeFile(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading job...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: "30px 0" }}>
        <div className="error-message">{error}</div>
        <Link className="btn btn-secondary" to="/jobs">
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="container" style={{ padding: "30px 0" }}>
      <div className="card">
        <div className="card-header">
          <h3>{job.title}</h3>
          <div style={{ color: "#666" }}>{job.companyName}</div>
        </div>

        <div style={{ color: "#555", marginBottom: 10 }}>
          <strong>Location:</strong> {job.location}{" "}
          {job.remote ? "(Remote)" : ""}
        </div>
        <div style={{ color: "#555", marginBottom: 10 }}>
          <strong>Salary:</strong> {job.salary?.min} - {job.salary?.max}{" "}
          {job.salary?.currency || ""}
        </div>
        <div style={{ color: "#555", marginBottom: 10 }}>
          <strong>Type:</strong> {job.jobType} • <strong>Level:</strong>{" "}
          {job.experienceLevel}
        </div>

        <div style={{ marginBottom: 12 }}>
          {(job.skills || []).map((s) => (
            <span key={s} className="badge badge-primary">
              {s}
            </span>
          ))}
        </div>

        <div style={{ marginBottom: 10 }}>
          <h4 style={{ marginBottom: 8 }}>Description</h4>
          <p style={{ color: "#555", whiteSpace: "pre-wrap" }}>
            {job.description}
          </p>
        </div>

        <div style={{ marginBottom: 10 }}>
          <h4 style={{ marginBottom: 8 }}>Requirements</h4>
          <p style={{ color: "#555", whiteSpace: "pre-wrap" }}>
            {job.requirements}
          </p>
        </div>
      </div>

      {success && <div className="success-message">{success}</div>}

      {user?.role === "jobseeker" ? (
        <div className="card">
          <div className="card-header">
            <h3>Apply for this job</h3>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={apply}>
            <div className="form-group">
              <label>Cover Letter (optional)</label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write a short message to the employer..."
              />
            </div>

            <div className="form-group">
              <label>
                Resume PDF (optional if already uploaded in Profile)
              </label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
            </div>

            <button
              className="btn btn-success"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      ) : user ? (
        <div className="info-message">
          Only Job Seekers can apply. Switch to a Job Seeker account to apply.
        </div>
      ) : (
        <div className="info-message">
          Please <Link to="/login">login</Link> as a Job Seeker to apply.
        </div>
      )}
    </div>
  );
};

export default JobDetails;
