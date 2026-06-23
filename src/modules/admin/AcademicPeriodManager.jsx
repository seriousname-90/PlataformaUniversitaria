import React, { useState } from 'react';
import { CalendarDays, Edit2, Plus, Power, Search, Trash2 } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Button } from '../../components/shared/Button';
import { Card } from '../../components/shared/Card';
import { Input } from '../../components/shared/Input';
import { Modal } from '../../components/shared/Modal';
import { Table } from '../../components/shared/Table';
import { Toast } from '../../components/shared/Toast';

export default function AcademicPeriodManager() {
  useDocumentTitle('Periodos Academicos');

  const { periods, addPeriod, updatePeriod, deletePeriod } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [periodToDelete, setPeriodToDelete] = useState(null);
  const [form, setForm] = useState({ name: '', startDate: '', endDate: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const filteredPeriods = periods.filter((period) =>
    period.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(period.id).includes(searchTerm)
  );

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrentId(null);
    setForm({ name: '', startDate: '', endDate: '' });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (period) => {
    setIsEditMode(true);
    setCurrentId(period.id);
    setForm({
      name: period.name,
      startDate: period.startDate,
      endDate: period.endDate
    });
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'El nombre es obligatorio.';
    if (!form.startDate) nextErrors.startDate = 'La fecha de inicio es obligatoria.';
    if (!form.endDate) nextErrors.endDate = 'La fecha de fin es obligatoria.';
    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      nextErrors.endDate = 'La fecha de fin debe ser posterior al inicio.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    if (isEditMode) {
      updatePeriod(currentId, form);
      setToast({ show: true, message: 'Periodo actualizado con exito.', type: 'success' });
    } else {
      addPeriod({ ...form, isActive: false });
      setToast({ show: true, message: 'Periodo creado con exito.', type: 'success' });
    }

    setModalOpen(false);
  };

  const handleToggleActive = (period) => {
    updatePeriod(period.id, { isActive: !period.isActive });
    setToast({
      show: true,
      message: period.isActive ? 'Periodo desactivado.' : 'Periodo activado como vigente.',
      type: period.isActive ? 'info' : 'success'
    });
  };

  const requestDelete = (period) => {
    setPeriodToDelete(period);
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (!periodToDelete) return;
    deletePeriod(periodToDelete.id);
    setDeleteOpen(false);
    setToast({ show: true, message: 'Periodo eliminado del sistema.', type: 'info' });
    setPeriodToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Periodos Academicos</h2>
          <p className="text-xs text-slate-500 mt-1">
            Administra ciclos lectivos, fechas oficiales y el periodo vigente.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal} className="text-xs py-2 font-bold shadow-md shadow-blue-500/10">
          <Plus size={16} className="mr-1.5" />
          Agregar Periodo
        </Button>
      </div>

      <Card bodyClassName="flex items-center gap-3 p-4">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Buscar periodo por ID o nombre..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full text-sm outline-none placeholder-slate-400 bg-transparent text-slate-700"
        />
      </Card>

      <Table
        headers={['ID', 'Nombre', 'Fecha Inicio', 'Fecha Fin', 'Estado', 'Acciones']}
        data={filteredPeriods}
        itemsPerPage={5}
        emptyMessage="No se encontraron periodos academicos."
        renderRow={(period) => (
          <tr key={period.id} className="hover:bg-slate-50/50">
            <td className="px-6 py-4 font-bold text-xs text-slate-500">#{period.id}</td>
            <td className="px-6 py-4 font-semibold text-slate-800">{period.name}</td>
            <td className="px-6 py-4 text-xs text-slate-500 font-medium">{period.startDate}</td>
            <td className="px-6 py-4 text-xs text-slate-500 font-medium">{period.endDate}</td>
            <td className="px-6 py-4">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase border ${
                period.isActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}>
                {period.isActive ? 'Activo' : 'Inactivo'}
              </span>
            </td>
            <td className="px-6 py-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleActive(period)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    period.isActive
                      ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-emerald-600'
                  }`}
                  title={period.isActive ? 'Desactivar periodo' : 'Activar periodo'}
                >
                  <Power size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => openEditModal(period)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition-colors"
                  title="Editar periodo"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => requestDelete(period)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-rose-600 transition-colors"
                  title="Eliminar periodo"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </td>
          </tr>
        )}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditMode ? 'Editar Periodo Academico' : 'Agregar Periodo Academico'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
            <CalendarDays size={20} className="text-blue-600 shrink-0" />
            <p className="text-xs text-blue-800 font-medium">
              Las fechas se usan para agrupar cursos, reportes financieros y actividad academica.
            </p>
          </div>

          <Input
            label="Nombre"
            name="name"
            required
            value={form.name}
            onChange={(event) => updateForm('name', event.target.value)}
            error={errors.name}
            placeholder="Ej: II-2026"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Fecha Inicio"
              name="startDate"
              type="date"
              required
              value={form.startDate}
              onChange={(event) => updateForm('startDate', event.target.value)}
              error={errors.startDate}
            />
            <Input
              label="Fecha Fin"
              name="endDate"
              type="date"
              required
              value={form.endDate}
              onChange={(event) => updateForm('endDate', event.target.value)}
              error={errors.endDate}
            />
          </div>

          <div className="border-t border-slate-100 pt-4 flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {isEditMode ? 'Guardar Cambios' : 'Crear Periodo'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Confirmacion de Eliminacion"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Esta accion eliminara el periodo {periodToDelete?.name}. Los cursos asociados conservaran su referencia numerica.
          </p>
          <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">
            <Button variant="secondary" onClick={() => setDeleteOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Eliminar
            </Button>
          </div>
        </div>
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
