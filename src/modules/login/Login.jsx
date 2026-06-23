import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { BookOpen, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import { Button } from '../../components/shared/Button';
import { Input } from '../../components/shared/Input';

export default function Login() {
  useDocumentTitle(''); // Default title: Plataforma Universitaria - UTM
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If user is already logged in, redirect them to their respective dashboard
  useEffect(() => {
    if (user) {
      navigate(`/${user.role}/dashboard`);
    }
  }, [user, navigate]);

  // Demo user lookup helper to auto-populate fields
  const demoUsers = {
    student: { email: 'estudiante@utm.com', pass: '123456' },
    teacher: { email: 'docente@utm.com', pass: '123456' },
    admin: { email: 'admin@utm.com', pass: '123456' },
    finance: { email: 'finanzas@utm.com', pass: '123456' },
    executive: { email: 'ejecutivo@utm.com', pass: '123456' }
  };

  const handleRoleSelect = (e) => {
    const role = e.target.value;
    setSelectedRole(role);
    if (demoUsers[role]) {
      setEmail(demoUsers[role].email);
      setPassword(demoUsers[role].pass);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Artificial delay for premium loading state feedback
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (res.success) {
        navigate(`/${res.user.role}/dashboard`);
      } else {
        setError(res.message);
      }
    }, 800);
  };

  // Pre-load default student login on mount
  useEffect(() => {
    setEmail(demoUsers.student.email);
    setPassword(demoUsers.student.pass);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-500/10 blur-3xl" />

      {/* Login Card */}
      <div className="w-full max-w-md bg-slate-800/80 backdrop-blur-md border border-slate-700/60 rounded-2xl shadow-xl overflow-hidden p-6 md:p-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-3.5 rounded-2xl text-white shadow-lg shadow-orange-600/25 mb-4 animate-pulse-slow">
            <BookOpen size={36} className="stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Plataforma Universitaria
          </h1>
          <p className="text-slate-400 text-sm font-medium mt-1">
            Universidad Tecnológica La Mejor
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Quick Role Autofill (Mock Helper) */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Simulador: Autocompletar por Rol
            </label>
            <select
              value={selectedRole}
              onChange={handleRoleSelect}
              className="w-full rounded-lg bg-slate-700 border border-slate-600 px-3 py-2 text-sm text-slate-200 outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <option value="student">Estudiante (Ana Student)</option>
              <option value="teacher">Docente (Carlos Teacher)</option>
              <option value="admin">Administrador (Maria Admin)</option>
              <option value="finance">Financiero (Jose Finance)</option>
              <option value="executive">Ejecutivo (Rosa Executive)</option>
            </select>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Mail size={16} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@utm.com"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Contraseña
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            loading={loading}
            className="w-full py-2.5 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md"
          >
            <LogIn size={16} className="mr-2" />
            Iniciar Sesión
          </Button>

        </form>

        {/* Footer Credit */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500 font-medium">
            Desarrollado para la Universidad Tecnológica La Mejor
          </p>
        </div>

      </div>
    </div>
  );
}
