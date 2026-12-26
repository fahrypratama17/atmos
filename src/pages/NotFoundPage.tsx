import { CloudOff } from 'lucide-react';
import { Link } from 'react-router';

const NotFoundPage = () => {
  return (
    <main className="not-found">
      <CloudOff size={54} />

      <h1>404</h1>

      <h2>Lost in the clouds?</h2>

      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="primary-button">
        Back to dashboard
      </Link>
    </main>
  );
};

export default NotFoundPage;
