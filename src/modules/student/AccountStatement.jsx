import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Modal } from '../../components/shared/Modal';
import { Toast } from '../../components/shared/Toast';
import { CreditCard, CheckCircle, Clock, Award, DollarSign, Wallet } from 'lucide-react';

export default function AccountStatement() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, payments, payPendingTransaction } = useData();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Tarjeta');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [loading, setLoading] = useState(false);

  const student = students.find((s) => s.email === user.email);

  if (!student) {
    return (
      <div className="p-6 text-center text-slate-500">
        No se encontraron datos del estudiante.
      </div>
    );
  }

  // Get student transactions
  const studentTx = payments.filter((p) => p.studentId === student.id);

  // Financial calculations
  const totalPaid = studentTx.filter((p) => p.status === 'Pagado').reduce((sum, p) => sum + p.amount, 0);
  const totalOwed = studentTx.filter((p) => p.status === 'Pendiente').reduce((sum, p) => sum + p.amount, 0);
  const balance = -totalOwed;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(val);
  };

  const handleOpenPaymentModal = (tx) => {
    setSelectedTx(tx);
    setModalOpen(true);
  };

  const handlePay = () => {
    if (!selectedTx) return;
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      payPendingTransaction(selectedTx.id);
      setLoading(false);
      setModalOpen(false);
      setToast({
        show: true,
        message: `Pago de ${selectedTx.concept} por ${formatCurrency(selectedTx.amount)} procesado con éxito.`,
        type: 'success'
      });
      setSelectedTx(null);
    }, 850);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Estado de Cuenta</h2>
        <p className="text-xs text-slate-500 mt-1">
          Historial financiero, saldos de matrícula y pagos realizados.
        </p>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Paid */}
        <Card bodyClassName="flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 p-3.5 rounded-xl">
            <Wallet size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Cancelado</span>
            <span className="text-2xl font-extrabold text-emerald-600">{formatCurrency(totalPaid)}</span>
          </div>
        </Card>

        {/* Total Owed */}
        <Card bodyClassName="flex items-center gap-4">
          <div className={`p-3.5 rounded-xl ${totalOwed > 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
            <Clock size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Pendiente</span>
            <span className={`text-2xl font-extrabold ${totalOwed > 0 ? 'text-amber-600' : 'text-slate-500'}`}>
              {formatCurrency(totalOwed)}
            </span>
          </div>
        </Card>

        {/* Balance */}
        <Card bodyClassName="flex items-center gap-4">
          <div className={`p-3.5 rounded-xl ${totalOwed > 0 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
            <DollarSign size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Balance Actual</span>
            <span className={`text-2xl font-extrabold ${totalOwed > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {formatCurrency(balance)}
            </span>
          </div>
        </Card>
      </div>

      {/* Transaction History Table */}
      <Card title="Historial de Transacciones">
        <Table
          headers={['ID Trans.', 'Fecha', 'Concepto', 'Monto', 'Método', 'Estado', 'Acción']}
          data={studentTx}
          pagination={false}
          emptyMessage="No se registran transacciones para esta cuenta."
          renderRow={(tx) => (
            <tr key={tx.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">#{tx.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{tx.date}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{tx.concept}</td>
              <td className="px-6 py-4 font-bold text-slate-700">{formatCurrency(tx.amount)}</td>
              <td className="px-6 py-4 text-xs font-medium text-slate-500">{tx.method || '-'}</td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                  tx.status === 'Pagado'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                }`}>
                  {tx.status}
                </span>
              </td>
              <td className="px-6 py-4">
                {tx.status === 'Pendiente' ? (
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => handleOpenPaymentModal(tx)}
                    className="px-2.5 py-1 text-xs"
                  >
                    <CreditCard size={13} className="mr-1" />
                    Pagar
                  </Button>
                ) : (
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <CheckCircle size={14} className="text-emerald-500" /> Cancelado
                  </span>
                )}
              </td>
            </tr>
          )}
        />
      </Card>

      {/* Simulated Payment Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Simular Pago de Matrícula/Cuota"
      >
        {selectedTx && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Descripción de la cuota</span>
              <h4 className="font-bold text-slate-800 text-sm mt-0.5">{selectedTx.concept}</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-xs text-slate-500">Monto a cancelar:</span>
                <span className="text-base font-extrabold text-blue-600">{formatCurrency(selectedTx.amount)}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Método de Pago
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['Tarjeta', 'Transferencia', 'Efectivo'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      paymentMethod === method
                        ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button variant="success" loading={loading} onClick={handlePay}>
                Confirmar Pago
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Toast Notification */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

    </div>
  );
}
