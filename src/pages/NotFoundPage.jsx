import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="not-found-page">
      <div className="not-found-code">404</div>
      <h2>Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist or has been moved.</p>
      
      <Link 
        to={isAuthenticated ? '/' : '/signin'} 
        className="btn-primary"
        id="notFoundBackBtn"
      >
        {isAuthenticated ? 'Back to Menu' : 'Back to Sign In'}
      </Link>
    </div>
  );
}
