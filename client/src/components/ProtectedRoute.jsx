import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Protect routes by checking for valid JWT token before rendering
const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!token) return <Navigate to="/login" />;

  return children;
};

export default ProtectedRoute;
