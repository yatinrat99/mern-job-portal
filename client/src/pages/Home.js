import { Link } from "react-router-dom";
import heroImage from "../image/img_heroSection.svg";

const Home = () => {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <div className="hero-section">
        <img src={heroImage} alt="hero" className="hero-img" />
        <div className="card">
          <div className="card-header">
            <h3>Find your next opportunity</h3>
          </div>
          <p style={{ color: "#555", marginBottom: 16 }}>
            Search jobs by skills, location, salary and apply with your resume.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>

        <div className="grid grid-3">
          <div className="card">
            <div className="card-header">
              <h3>Job Seekers</h3>
            </div>
            <p style={{ color: "#555" }}>
              Create a profile, upload your resume and track application status.
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Employers</h3>
            </div>
            <p style={{ color: "#555" }}>
              Post jobs, review applicants and update hiring status.
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Admin</h3>
            </div>
            <p style={{ color: "#555" }}>
              Moderate postings, manage users and view platform analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
