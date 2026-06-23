import React, { useMemo, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Input } from '../../components/shared/Input';
import { Table } from '../../components/shared/Table';

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(value || 0);

export default function PaymentHistory() {
  useDocumentTitle('Historial de Pagos');
  const { payments, students } = useData();
  const [filters, setFilters] = useState({ query: '', date: '', concept: '' });

  const conceptOptions = useMemo(() => {
    const concepts = [...new Set(payments.map((payment) => payment.concept).filter(Boolean))];
    return concepts.map((concept) => ({ value: concept, label: concept }));
  }, [payments]);

  const filteredPayments = payments.filter((payment) => {
    const student = students.find((item) => item.id === payment.studentId);
    const query = filters.query.toLowerCase().trim();
    const matchesStudent = !query ||
      student?.name.toLowerCase().includes(query) ||
      student?.studentId.toLowerCase().includes(query) ||
      String(payment.id).includes(query);
    const matchesDate = !filters.date || payment.date === filters.date;
    const matchesConcept = !filters.concept || payment.concept === filters.concept;

    return matchesStudent && matchesDate && matchesConcept;
  });

  const updateFilter = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Historial de Pagos</h2>
        <p className="text-xs text-slate-500 mt-1">Consulta transacciones por estudiante, fecha y concepto.</p>
      </div>

      <Card className="bg-white/80 backdrop-blur">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Estudiante o ID</label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-500">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                value={filters.query}
                onChange={(event) => updateFilter('query', event.target.value)}
                placeholder="Nombre, carne o transaccion"
                className="w-full text-sm outline-none bg-transparent"
              />
            </div>
          </div>
          <Input
            label="Fecha"
            name="date"
            type="date"
            value={filters.date}
            onChange={(event) => updateFilter('date', event.target.value)}
            className="mb-0"
          />
          <Input
            label="Concepto"
            name="concept"
            type="select"
            placeholder="Todos los conceptos"
            value={filters.concept}
            onChange={(event) => updateFilter('concept', event.target.value)}
            options={conceptOptions}
            className="mb-0"
          />
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <Filter size={14} />
          {filteredPayments.length} transacciones encontradas
        </div>
      </Card>

      <Table
        headers={['ID', 'Estudiante', 'Fecha', 'Concepto', 'Monto', 'Metodo', 'Estado']}
        data={filteredPayments}
        itemsPerPage={10}
        emptyMessage="No se encontraron pagos con los filtros seleccionados."
        renderRow={(payment) => {
          const student = students.find((item) => item.id === payment.studentId);
          return (
            <tr key={payment.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">#{payment.id}</td>
              <td className="px-6 py-4">
                <p className="font-semibold text-slate-800">{student?.name || 'No registrado'}</p>
                <p className="text-[10px] text-slate-400">{student?.studentId || '-'}</p>
              </td>
              <td className="px-6 py-4 text-xs text-slate-500">{payment.date}</td>
              <td className="px-6 py-4 font-semibold text-slate-700">{payment.concept}</td>
              <td className="px-6 py-4 font-bold text-slate-800">{formatCurrency(payment.amount)}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{payment.method || '-'}</td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase border ${
                  payment.status === 'Pagado'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : 'bg-amber-50 text-amber-700 border-amber-100'
                }`}>
                  {payment.status}
                </span>
              </td>
            </tr>
          );
        }}
      />
    </div>
  );
}
