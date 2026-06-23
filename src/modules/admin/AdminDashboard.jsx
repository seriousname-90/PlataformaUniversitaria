import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Users, Briefcase, BookOpen, Layers, Activity, Calendar } from 'lucide-react';

export default function AdminDashboard() {
  useDocumentTitle('Administrador');
  const { students, teachers, courses, periods, payments } = useData();

  // Basic stats
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalCourses = courses.length;
  const totalPeriods = periods.length;

  // Career distribution calculation
  const careerCounts = students.reduce((acc, curr) => {
    acc[curr.career] = (acc[curr.career] || 0) + 1;
    return acc;
  }, {});

  const careerChartData = Object.keys(careerCounts).map((career) => ({
    name: career.replace('Ingeniería ', 'Ing. '), // Shorten labels
    value: careerCounts[career]
  }));

  // Recharts color palette
  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#3b82f6', '#f43f5e', '#8b5cf6'];

  // Recent activity logs (simulated using mock student enrollment details and recent payments)
  const recentActivities = [
    { id: 1, type: 'Matrícula', desc: 'Ana Student se matriculó en IC-4810 (Administración de Proyectos)', date: '2026-06-23' },
    { id: 2, type: 'Pago', desc: 'Pedro Picapiedra canceló cuota de Matrícula (CRC 850,000)', date: '2026-06-22' },
    { id: 3, type: 'Docente', desc: 'Carlos Teacher actualizó notas de Ingeniería de Software', date: '2026-06-21' },
    { id: 4, type: 'Curso', desc: 'Se creó la nueva asignatura: BD-2201 (Bases de Datos I)', date: '2026-06-20' },
    { id: 5, type: 'Período', desc: 'Período académico I Semestre 2026 establecido como Activo', date: '2026-06-15' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Panel Administrativo</h2>
        <p className="text-xs text-slate-500 mt-1">
          Métricas generales y control global de los recursos académicos.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Students */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl shrink-0">
            <Users size={22} />
          </div>
          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Estudiantes</span>
            <span className="text-xl font-extrabold text-slate-800">{totalStudents}</span>
          </div>
        </Card>

        {/* Total Teachers */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl shrink-0">
            <Briefcase size={22} />
          </div>
          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Docentes</span>
            <span className="text-xl font-extrabold text-slate-800">{totalTeachers}</span>
          </div>
        </Card>

        {/* Total Courses */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-amber-100 text-amber-600 p-3 rounded-xl shrink-0">
            <BookOpen size={22} />
          </div>
          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Asignaturas</span>
            <span className="text-xl font-extrabold text-slate-800">{totalCourses}</span>
          </div>
        </Card>

        {/* Total Periods */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-slate-100 text-slate-600 p-3 rounded-xl shrink-0">
            <Layers size={22} />
          </div>
          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Períodos</span>
            <span className="text-xl font-extrabold text-slate-800">{totalPeriods}</span>
          </div>
        </Card>

      </div>

      {/* Main grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pie Chart Student Careers */}
        <Card title="Distribución de Alumnos por Carrera" className="lg:col-span-1" bodyClassName="h-72">
          {careerChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={careerChartData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {careerChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #f1f5f9' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconSize={8}
                  iconType="circle"
                  wrapperStyle={{ fontSize: '10px', fontWeight: 'semibold' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-xs">
              Sin datos de estudiantes.
            </div>
          )}
        </Card>

        {/* Recent Activity Feed */}
        <Card title="Bitácora de Actividad Reciente" className="lg:col-span-2">
          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex gap-3 text-xs py-2.5 border-b border-slate-100 last:border-0">
                <div className="bg-slate-100 text-slate-500 p-2 rounded-lg h-fit shrink-0">
                  <Activity size={15} />
                </div>
                <div className="flex-1">
                  <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[10px] uppercase mr-2 inline-block">
                    {act.type}
                  </span>
                  <p className="text-slate-600 font-medium mt-1">{act.desc}</p>
                  <span className="text-[10px] text-slate-400 block mt-1.5 flex items-center gap-1">
                    <Calendar size={12} /> {act.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>

    </div>
  );
}
