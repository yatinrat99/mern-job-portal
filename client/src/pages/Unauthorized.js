import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="container" style={{ padding: '30px 0' }}>
      <div className="card">
        <div className="card-header">
          <h3>Unauthorized</h3>
        </div>
        <p style={{ color: '#555', marginBottom: 16 }}>
          You don’t have permission to access this page.
        </p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
