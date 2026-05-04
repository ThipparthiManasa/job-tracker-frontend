import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🎯</span>
        <span className="font-bold text-gray-900 text-lg">JobTracker AI</span>
      </div>
      <div className="flex items-center gap-1">
        <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
        <NavLink to="/applications" className={linkClass}>Applications</NavLink>
        <NavLink to="/analyze" className={linkClass}>Quick Analyze</NavLink>
        <NavLink to="/add" className={linkClass}>
          <span className="flex items-center gap-1">
            <span>+</span> Add Job
          </span>
        </NavLink>
      </div>
    </nav>
  );
}
