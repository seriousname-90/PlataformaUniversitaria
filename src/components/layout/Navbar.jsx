import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, User, Menu, Bell, BookOpen } from 'lucide-react';

export const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const roleTranslations = {
    student: 'Estudiante',
    teacher: 'Docente',
    admin: 'Administrador',
    finance: 'Financiero',
    executive: 'Ejecutivo'
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="px-4 py-3 flex items-center justify-between">
        
        {/* Left Side: Brand Logo and Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 md:hidden transition-colors"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-2 rounded-lg text-white shadow-sm shadow-orange-600/30">
              <BookOpen size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-sm md:text-base font-bold leading-tight tracking-tight">
                Plataforma Universitaria
              </h1>
              <p className="text-[10px] text-slate-400 font-medium">
                Universidad Tecnológica La Mejor (UTM)
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Actions and Profile Dropdown */}
        <div className="flex items-center gap-4">
          {/* Notifications Placeholder */}
          <button className="relative p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 hover:bg-slate-800 p-1.5 rounded-lg transition-colors text-left"
              >
                <div className="bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-slate-200 border border-slate-600">
                  {user.name.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold">{user.name}</p>
                  <span className="text-[10px] bg-slate-800 border border-slate-700 text-amber-500 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mt-0.5">
                    {roleTranslations[user.role] || user.role}
                  </span>
                </div>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-white text-slate-800 rounded-xl shadow-lg border border-slate-100 py-1.5 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-slate-100 sm:hidden">
                      <p className="text-xs font-semibold text-slate-800">{user.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                    </div>
                    <div className="px-4 py-2 border-b border-slate-100 hidden sm:block">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Sesión como</p>
                      <p className="text-xs font-medium text-slate-500 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-rose-50 hover:text-rose-600 text-slate-700 flex items-center gap-2 transition-colors font-medium"
                    >
                      <LogOut size={16} />
                      Cerrar Sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
