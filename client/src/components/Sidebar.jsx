import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Persistent navigation sidebar with brand logo and user info
const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-navy text-white h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-tight">Schmooze Media</h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={({ isActive }) => `flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-indigo text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/submit" className={({ isActive }) => `flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-indigo text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
          <PlusCircle size={20} />
          <span>New Idea</span>
        </NavLink>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="mb-4">
          <p className="text-sm text-slate-400 truncate">{user?.email}</p>
        </div>
        <button onClick={handleLogout} className="flex items-center space-x-3 p-3 w-full rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
