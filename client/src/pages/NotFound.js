import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>404 - Page Not Found</h3>
        </div>
        <p style={{ color: '#555', marginBottom: 16 }}>
          The page you’re looking for doesn’t exist.
        </p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
