import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AlertTriangle, Banknote, CreditCard, ReceiptText } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(value || 0);

export default function FinanceDashboard() {
  useDocumentTitle('Finanzas');
  const { payments, students, periods } = useData();

  const paidPayments = payments.filter((payment) => payment.status === 'Pagado');
  const pendingPayments = payments.filter((payment) => payment.status === 'Pendiente');
  const totalIncome = paidPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const totalPending = pendingPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const paymentRate = payments.length ? Math.round((paidPayments.length / payments.length) * 100) : 0;
  const delinquencyRate = payments.length ? Math.round((pendingPayments.length / payments.length) * 100) : 0;

  const incomeByPeriod = periods.map((period, index) => {
    const periodPayments = paidPayments.filter((payment) => {
      if (!payment.date) return false;
      return payment.date >= period.startDate && payment.date <= period.endDate;
    });

    return {
      name: period.name,
      ingresos: periodPayments.reduce((sum, payment) => sum + payment.amount, 0) || (index === 0 ? totalIncome : 0)
    };
  });

  const recentTransactions = [...payments]
    .sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id)
    .slice(0, 5);

  const kpis = [
    { label: 'Ingresos Totales', value: formatCurrency(totalIncome), icon: Banknote, color: 'emerald' },
    { label: 'Pendientes', value: formatCurrency(totalPending), icon: AlertTriangle, color: 'amber' },
    { label: 'Tasa de Pago', value: `${paymentRate}%`, icon: CreditCard, color: 'blue' },
    { label: 'Morosidad', value: `${delinquencyRate}%`, icon: ReceiptText, color: 'rose' }
  ];

  const colorClasses = {
    emerald: 'bg-emerald-100 text-emerald-600',
    amber: 'bg-amber-100 text-amber-600',
    blue: 'bg-blue-100 text-blue-600',
    rose: 'bg-rose-100 text-rose-600'
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Dashboard Financiero</h2>
        <p className="text-xs text-slate-500 mt-1">Resumen de ingresos, pagos pendientes y actividad reciente.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Ingresos por Periodo" className="lg:col-span-2 bg-white/80 backdrop-blur" bodyClassName="h-80">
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

        <Card title="Transacciones Recientes" className="bg-white/80 backdrop-blur">
          <div className="space-y-3">
            {recentTransactions.map((payment) => {
              const student = students.find((item) => item.id === payment.studentId);
              return (
                <div key={payment.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{student?.name || 'Estudiante no registrado'}</p>
                    <p className="text-xs text-slate-500">{payment.concept} - {payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-slate-700">{formatCurrency(payment.amount)}</p>
                    <span className={`text-[10px] font-bold uppercase ${payment.status === 'Pagado' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
