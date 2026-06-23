import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  User,
  PlusCircle,
  Calendar,
  GraduationCap,
  CreditCard,
  History,
  BookOpen,
  Users,
  Briefcase,
  Layers,
  DollarSign,
  Receipt,
  TrendingUp,
  X
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  if (!user) return null;

  const role = user.role;

  // Define menu items based on role
  const menuConfig = {
    student: [
      { path: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/student/profile', label: 'Mi Perfil', icon: User },
      { path: '/student/enrollment', label: 'Matrícula', icon: PlusCircle },
      { path: '/student/schedule', label: 'Horarios', icon: Calendar },
      { path: '/student/grades', label: 'Calificaciones', icon: GraduationCap },
      { path: '/student/account', label: 'Estado de Cuenta', icon: CreditCard },
      { path: '/student/history', label: 'Historial Académico', icon: History }
    ],
    teacher: [
      { path: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/teacher/courses', label: 'Mis Cursos', icon: BookOpen }
    ],
    admin: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/admin/students', label: 'Gestión Alumnos', icon: Users },
      { path: '/admin/teachers', label: 'Gestión Docentes', icon: Briefcase },
      { path: '/admin/courses', label: 'Gestión Cursos', icon: BookOpen },
      { path: '/admin/periods', label: 'Períodos Académicos', icon: Layers }
    ],
    finance: [
      { path: '/finance/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/finance/payments', label: 'Registrar Pago', icon: DollarSign },
      { path: '/finance/history', label: 'Historial Pagos', icon: Receipt }
    ],
    executive: [
      { path: '/executive/dashboard', label: 'Dashboard Ejecutivo', icon: TrendingUp }
    ]
  };

  const currentMenu = menuConfig[role] || [];

  const activeClass = 'flex items-center gap-3 px-4 py-3 text-sm font-semibold text-blue-600 bg-blue-50/70 border-r-4 border-blue-600 rounded-l-lg transition-all duration-200';
  const inactiveClass = 'flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 border-r-4 border-transparent rounded-l-lg transition-all duration-200';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-[61px] bottom-0 left-0 z-40 w-64 bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } h-[calc(100vh-61px)]`}
      >
        {/* Header (Mobile Close Button) */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 md:hidden">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Menú Principal</span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow py-6 pl-3 overflow-y-auto space-y-1">
          {currentMenu.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={index}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
              >
                <Icon size={18} className="shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <p className="text-[10px] text-slate-400 font-semibold text-center">
            UTM © 2026 - V1.0.0
          </p>
        </div>
      </aside>
    </>
  );
};
