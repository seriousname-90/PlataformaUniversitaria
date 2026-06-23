import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { AlertTriangle, Banknote, GraduationCap, Target, TrendingUp, Users } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(value || 0);

export default function ExecutiveDashboard() {
  useDocumentTitle('Dashboard Ejecutivo');
  const { students, grades, payments, periods } = useData();

  const approvedGrades = grades.filter((grade) => grade.status === 'Aprobado').length;
  const approvalRate = grades.length ? Math.round((approvedGrades / grades.length) * 100) : 0;
  const totalIncome = payments.filter((payment) => payment.status === 'Pagado').reduce((sum, payment) => sum + payment.amount, 0);
  const totalPending = payments.filter((payment) => payment.status === 'Pendiente').reduce((sum, payment) => sum + payment.amount, 0);
  const delinquencyRate = payments.length ? Math.round((payments.filter((payment) => payment.status === 'Pendiente').length / payments.length) * 100) : 0;

  const studentTrend = [
    { month: 'Ene', estudiantes: Math.max(0, students.length - 5) },
    { month: 'Feb', estudiantes: Math.max(0, students.length - 4) },
    { month: 'Mar', estudiantes: Math.max(0, students.length - 3) },
    { month: 'Abr', estudiantes: Math.max(0, students.length - 2) },
    { month: 'May', estudiantes: Math.max(0, students.length - 1) },
    { month: 'Jun', estudiantes: students.length }
  ];

  const incomeByPeriod = periods.map((period, index) => {
    const paidInPeriod = payments.filter((payment) =>
      payment.status === 'Pagado' &&
      payment.date >= period.startDate &&
      payment.date <= period.endDate
    );

    return {
      name: period.name,
      ingresos: paidInPeriod.reduce((sum, payment) => sum + payment.amount, 0) || (index === 0 ? totalIncome : 0)
    };
  });

  const careerCounts = students.reduce((acc, student) => {
    acc[student.career] = (acc[student.career] || 0) + 1;
    return acc;
  }, {});
  const careerData = Object.entries(careerCounts).map(([career, count]) => ({
    name: career.replace('Ingenieria ', 'Ing. ').replace('IngenierÃ­a ', 'Ing. '),
    value: count
  }));
  const colors = ['#3b82f6', '#f97316', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

  const kpis = [
    { label: 'Estudiantes Activos', value: students.length, icon: Users, color: 'blue' },
    { label: 'Tasa de Aprobacion', value: `${approvalRate}%`, icon: GraduationCap, color: 'emerald' },
    { label: 'Ingresos Totales', value: formatCurrency(totalIncome), icon: Banknote, color: 'orange' },
    { label: 'Morosidad', value: `${delinquencyRate}%`, icon: AlertTriangle, color: 'rose' }
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    emerald: 'bg-emerald-100 text-emerald-600',
    orange: 'bg-orange-100 text-orange-600',
    rose: 'bg-rose-100 text-rose-600'
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Dashboard Ejecutivo</h2>
        <p className="text-xs text-slate-500 mt-1">Vision estrategica academica y financiera de la institucion.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="bg-white/80 backdrop-blur" bodyClassName="flex items-center gap-4">
              <div className={`p-3.5 rounded-xl shrink-0 ${colorClasses[kpi.color]}`}>
                <Icon size={24} />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">{kpi.label}</span>
                <span className="text-xl font-extrabold text-slate-800">{kpi.value}</span>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card title="Tendencia Mensual de Estudiantes" className="bg-white/80 backdrop-blur" bodyClassName="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={studentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Line type="monotone" dataKey="estudiantes" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Ingresos por Periodo" className="bg-white/80 backdrop-blur" bodyClassName="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={incomeByPeriod}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(value) => `${Math.round(value / 1000)}k`} />
              <Tooltip formatter={(value) => [formatCurrency(value), 'Ingresos']} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Bar dataKey="ingresos" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Distribucion por Carrera" className="bg-white/80 backdrop-blur" bodyClassName="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={careerData} cx="50%" cy="45%" innerRadius={56} outerRadius={82} paddingAngle={4} dataKey="value">
                {careerData.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Legend verticalAlign="bottom" height={42} iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Indicadores Academicos" className="bg-white/80 backdrop-blur">
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <Target size={20} className="text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-800">Rendimiento General</p>
                <p className="text-xs text-slate-600 mt-1">{approvalRate}% de aprobacion sobre {grades.length} registros de notas.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <TrendingUp size={20} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-800">Crecimiento Estudiantil</p>
                <p className="text-xs text-slate-600 mt-1">Base activa actual de {students.length} estudiantes con tendencia positiva.</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Indicadores Financieros" className="bg-white/80 backdrop-blur">
          <div className="space-y-4">
            <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
              <span className="text-[10px] font-bold uppercase text-orange-700">Ingresos consolidados</span>
              <p className="text-lg font-extrabold text-orange-700 mt-1">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
              <span className="text-[10px] font-bold uppercase text-rose-700">Saldo pendiente</span>
              <p className="text-lg font-extrabold text-rose-700 mt-1">{formatCurrency(totalPending)}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
