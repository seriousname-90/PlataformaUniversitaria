import React, { useMemo, useState } from 'react';
import { CheckCircle, CreditCard, Receipt, Search, UserRound, Wallet } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Button } from '../../components/shared/Button';
import { Card } from '../../components/shared/Card';
import { Input } from '../../components/shared/Input';
import { Modal } from '../../components/shared/Modal';
import { Table } from '../../components/shared/Table';
import { Toast } from '../../components/shared/Toast';

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(value || 0);

const CONCEPT_OPTIONS = ['Matrícula', 'Parcial', 'Otro'];
const PAYMENT_METHOD_OPTIONS = ['Efectivo', 'Tarjeta', 'Transferencia'];

export default function PaymentProcessor() {
  useDocumentTitle('Registrar Pago');
  const { students, payments, registerPayment } = useData();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);
  const [form, setForm] = useState({ amount: '', method: 'Efectivo', concept: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const results = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return students.slice(0, 6);

    return students.filter((student) =>
      student.name.toLowerCase().includes(term) ||
      student.studentId.toLowerCase().includes(term)
    );
  }, [searchTerm, students]);

  const selectedStudent = students.find((student) => student.id === selectedStudentId);
  const studentPayments = selectedStudent
    ? payments.filter((payment) => payment.studentId === selectedStudent.id)
    : [];
  const totalPaid = studentPayments.filter((payment) => payment.status === 'Pagado').reduce((sum, payment) => sum + payment.amount, 0);
  const totalPending = studentPayments.filter((payment) => payment.status === 'Pendiente').reduce((sum, payment) => sum + payment.amount, 0);

  const openPaymentModal = () => {
    setForm({ amount: totalPending || '', method: 'Efectivo', concept: '' });
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const nextErrors = {};
    const numericAmount = Number(form.amount);
    if (!form.concept.trim()) nextErrors.concept = 'El concepto es obligatorio.';
    if (!form.amount || Number.isNaN(numericAmount) || numericAmount <= 0) nextErrors.amount = 'Ingrese un monto valido.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedStudent || !validateForm()) return;

    const result = registerPayment(selectedStudent.id, form.concept, form.amount, form.method, 'Pagado');
    const receiptNumber = `UTM-${String(result.payment.id).padStart(5, '0')}`;

    setLastReceipt({
      ...result.payment,
      receiptNumber,
      studentName: selectedStudent.name,
      studentId: selectedStudent.studentId
    });
    setModalOpen(false);
    setReceiptOpen(true);
    setToast({ show: true, message: `Pago registrado. Comprobante ${receiptNumber} generado.`, type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Registro de Pagos</h2>
        <p className="text-xs text-slate-500 mt-1">Busca un estudiante, revisa su cuenta y registra pagos oficiales.</p>
      </div>

      <Card bodyClassName="space-y-4">
        <div className="flex items-center gap-3">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre o carne..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full text-sm outline-none placeholder-slate-400 bg-transparent text-slate-700"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {results.map((student) => (
            <button
              key={student.id}
              type="button"
              onClick={() => setSelectedStudentId(student.id)}
              className={`text-left p-4 rounded-xl border transition-all ${
                selectedStudentId === student.id
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-slate-100 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 text-orange-600 p-2.5 rounded-xl">
                  <UserRound size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.studentId} - {student.career}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {selectedStudent && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card title="Informacion del Estudiante" className="bg-white/80 backdrop-blur">
            <div className="space-y-3 text-sm">
              <p><span className="font-bold text-slate-500">Nombre:</span> {selectedStudent.name}</p>
              <p><span className="font-bold text-slate-500">Carne:</span> {selectedStudent.studentId}</p>
              <p><span className="font-bold text-slate-500">Carrera:</span> {selectedStudent.career}</p>
              <p><span className="font-bold text-slate-500">Correo:</span> {selectedStudent.email}</p>
              <Button variant="success" onClick={openPaymentModal} className="w-full mt-2">
                <Wallet size={16} className="mr-2" />
                Registrar Pago
              </Button>
            </div>
          </Card>

          <Card title="Estado de Cuenta" className="lg:col-span-2 bg-white/80 backdrop-blur">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <span className="text-[10px] font-bold uppercase text-emerald-700">Cancelado</span>
                <p className="text-lg font-extrabold text-emerald-700">{formatCurrency(totalPaid)}</p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
                <span className="text-[10px] font-bold uppercase text-amber-700">Pendiente</span>
                <p className="text-lg font-extrabold text-amber-700">{formatCurrency(totalPending)}</p>
              </div>
              <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
                <span className="text-[10px] font-bold uppercase text-blue-700">Transacciones</span>
                <p className="text-lg font-extrabold text-blue-700">{studentPayments.length}</p>
              </div>
            </div>

            <Table
              headers={['Fecha', 'Concepto', 'Monto', 'Metodo', 'Estado']}
              data={studentPayments}
              pagination={false}
              emptyMessage="No hay movimientos registrados para este estudiante."
              renderRow={(payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 text-xs text-slate-500">{payment.date}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{payment.concept}</td>
                  <td className="px-6 py-4 font-bold text-slate-700">{formatCurrency(payment.amount)}</td>
                  <td className="px-6 py-4 text-xs text-slate-500">{payment.method || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                      payment.status === 'Pagado' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                </tr>
              )}
            />
          </Card>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Registrar Pago">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
            <p className="text-xs text-slate-500">Estudiante</p>
            <p className="text-sm font-bold text-slate-800">{selectedStudent?.name} - {selectedStudent?.studentId}</p>
          </div>

          <Input
            label="Monto"
            name="amount"
            type="number"
            min="1"
            required
            value={form.amount}
            onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
            error={errors.amount}
            placeholder="Ej: 850000"
          />
          <Input
            label="Metodo de Pago"
            name="method"
            type="select"
            required
            value={form.method}
            onChange={(event) => setForm((prev) => ({ ...prev, method: event.target.value }))}
            options={PAYMENT_METHOD_OPTIONS.map((option) => ({ value: option, label: option }))}
          />
          <Input
            label="Concepto"
            name="concept"
            type="select"
            placeholder="Seleccionar concepto"
            required
            value={form.concept}
            onChange={(event) => setForm((prev) => ({ ...prev, concept: event.target.value }))}
            error={errors.concept}
            options={CONCEPT_OPTIONS.map((option) => ({ value: option, label: option }))}
          />

          <div className="border-t border-slate-100 pt-4 flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="success" type="submit">
              <CreditCard size={16} className="mr-2" />
              Confirmar Pago
            </Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={receiptOpen} onClose={() => setReceiptOpen(false)} title="Comprobante Generado">
        {lastReceipt && (
          <div className="space-y-5">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 flex gap-3">
              <CheckCircle size={22} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-emerald-800">Pago confirmado</p>
                <p className="text-xs text-emerald-700">Comprobante simulado generado correctamente.</p>
              </div>
            </div>

            <div className="border border-slate-100 rounded-xl p-5 space-y-2 text-sm">
              <p className="flex justify-between"><span className="text-slate-500">Comprobante</span><strong>{lastReceipt.receiptNumber}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">Estudiante</span><strong>{lastReceipt.studentName}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">Concepto</span><strong>{lastReceipt.concept}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">Metodo</span><strong>{lastReceipt.method}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">Fecha</span><strong>{lastReceipt.date}</strong></p>
              <p className="flex justify-between text-base border-t border-slate-100 pt-3 mt-3">
                <span className="text-slate-500">Monto</span><strong className="text-blue-600">{formatCurrency(lastReceipt.amount)}</strong>
              </p>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" onClick={() => setReceiptOpen(false)}>
                <Receipt size={16} className="mr-2" />
                Cerrar
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}
