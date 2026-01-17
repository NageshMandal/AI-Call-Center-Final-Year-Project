'use client';

import React from 'react';
import { LogOut } from 'lucide-react';

const NavBar = () => {
  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <header className="bg-gradient-to-r from-indigo-700 shadow-lg text-white">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <span className="text-2xl font-extrabold tracking-wide flex items-center gap-1">
          <span className=" bg-clip-text text-white">
            Admin Dashboard
          </span>
        </span>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 transition px-4 py-2 rounded-lg text-sm font-medium shadow-md"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>
    </header>
  );
};

export default NavBar;
