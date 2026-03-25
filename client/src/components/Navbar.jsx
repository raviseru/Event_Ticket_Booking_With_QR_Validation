import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Ticket, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 hover:opacity-80 transition">
          <Ticket className="text-blue-400" size={32} />
          <span>SmartTix</span>
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/events" className="text-slate-300 hover:text-white transition font-medium">Events</Link>
          {user ? (
            <>
              {user.role === 'admin' ? (
                <>
                  <Link to="/admin" className="hover:text-blue-400 transition font-medium">Dashboard</Link>
                  <Link to="/scan" className="hover:text-blue-400 transition font-medium">Scanner</Link>
                </>
              ) : (
                <Link to="/my-tickets" className="hover:text-blue-400 transition font-medium">My Tickets</Link>
              )}
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-1 bg-red-500/10 hover:bg-red-500/30 text-red-500 px-3 py-1.5 rounded-full transition"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-400 transition font-medium">Login</Link>
              <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition font-medium shadow-[0_0_15px_rgba(59,130,246,0.5)]">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
