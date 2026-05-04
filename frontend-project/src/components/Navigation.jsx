import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Navigation = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-blue-600">SmartPark</h1>
            <div className="hidden md:flex space-x-4">
              <a
                href="/cars"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Cars
              </a>
              <a
                href="/packages"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Packages
              </a>
              <a
                href="/service-records"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Service Records
              </a>
              <a
                href="/payments"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Payments
              </a>
              <a
                href="/invoices"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Invoices
              </a>
              <a
                href="/reports"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Reports
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-sm font-medium">
              {user?.username}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-medium transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
