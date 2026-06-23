import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Modal } from '../../components/shared/Modal';
import { Input } from '../../components/shared/Input';
import { Toast } from '../../components/shared/Toast';
import { Plus, Edit2, Trash2, Search, Briefcase } from 'lucide-react';

export default function TeacherManager() {
  useDocumentTitle('Administrador');
  const { teachers, courses, addTeacher, updateTeacher, deleteTeacher } = useData();

  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formTeacherId, setFormTeacherId] = useState('');
  const [formSpecialty, setFormSpecialty] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [errors, setErrors] = useState({});

  // Delete State
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Filtering
  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.teacherId.includes(searchTerm) ||
    teacher.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setIsEditMode(false);
    setFormName('');
    setFormTeacherId('');
    setFormSpecialty('');
    setFormEmail('');
    setFormPhone('');
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (teacher) => {
    setIsEditMode(true);
    setCurrentId(teacher.id);
    setFormName(teacher.name);
    setFormTeacherId(teacher.teacherId);
    setFormSpecialty(teacher.specialty);
    setFormEmail(teacher.email);
    setFormPhone(teacher.phone);
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formName.trim()) tempErrors.name = 'El nombre es obligatorio.';
    if (!formTeacherId.trim()) tempErrors.teacherId = 'El código de docente es obligatorio.';
    if (!formSpecialty.trim()) tempErrors.specialty = 'La especialidad es obligatoria.';
    if (!formEmail.trim()) {
      tempErrors.email = 'El correo es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formEmail)) {
      tempErrors.email = 'El correo no tiene un formato válido.';
    }
    if (!formPhone.trim()) tempErrors.phone = 'El teléfono es obligatorio.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const teacherData = {
      name: formName,
      teacherId: formTeacherId,
      specialty: formSpecialty,
      email: formEmail,
      phone: formPhone
    };

    if (isEditMode) {
      updateTeacher(currentId, teacherData);
      setToast({ show: true, message: 'Docente actualizado con éxito.', type: 'success' });
    } else {
      addTeacher(teacherData);
      setToast({ show: true, message: 'Docente registrado con éxito.', type: 'success' });
    }

    setModalOpen(false);
  };

  const handleDeleteClick = (id) => {
    setIdToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    deleteTeacher(idToDelete);
    setDeleteConfirmOpen(false);
    setToast({ show: true, message: 'Docente eliminado correctamente.', type: 'info' });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Gestión de Docentes</h2>
          <p className="text-xs text-slate-500 mt-1">
            Administra expedientes de profesores, especialidades y cursos asignados.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal} className="text-xs py-2 font-bold shadow-md shadow-blue-500/10">
          <Plus size={16} className="mr-1.5" />
          Registrar Docente
        </Button>
      </div>

      {/* Search Filter */}
      <Card bodyClassName="flex items-center gap-3 p-4">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Buscar docente por nombre, código o especialidad..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm outline-none placeholder-slate-400 bg-transparent text-slate-700"
        />
      </Card>

      {/* Teachers Table */}
      <Table
        headers={['ID Docente', 'Nombre Completo', 'Especialidad', 'Email', 'Materias Cargo', 'Acciones']}
        data={filteredTeachers}
        itemsPerPage={5}
        emptyMessage="No se encontraron registros de docentes."
        renderRow={(teacher) => {
          // Count courses assigned to this teacher
          const teacherCourses = courses.filter((c) => c.teacherId === teacher.id);
          
          return (
            <tr key={teacher.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{teacher.teacherId}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{teacher.name}</td>
              <td className="px-6 py-4 text-xs font-semibold text-slate-650">{teacher.specialty}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-medium">{teacher.email}</td>
              <td className="px-6 py-4 text-xs text-slate-500 font-bold">
                {teacherCourses.length > 0 ? (
                  <span className="bg-blue-55 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
                    {teacherCourses.length} curso(s)
                  </span>
                ) : (
                  <span className="text-slate-400 font-normal">Sin asignar</span>
                )}
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button
                  onClick={() => openEditModal(teacher)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition-colors"
                  title="Editar Profesor"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  onClick={() => handleDeleteClick(teacher.id)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-rose-600 transition-colors"
                  title="Eliminar Profesor"
                >
                  <Trash2 size={13} />
                </button>
              </td>
            </tr>
          );
        }}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditMode ? 'Editar Expediente de Docente' : 'Registrar Nuevo Docente'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nombre Completo"
            name="name"
            required
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            error={errors.name}
            placeholder="Ingrese el nombre completo"
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="ID de Docente"
              name="teacherId"
              required
              value={formTeacherId}
              onChange={(e) => setFormTeacherId(e.target.value)}
              error={errors.teacherId}
              placeholder="Ej: TCH-006"
            />
            <Input
              label="Teléfono"
              name="phone"
              required
              value={formPhone}
              onChange={(e) => setFormPhone(e.target.value)}
              error={errors.phone}
              placeholder="Ej: +506 7000-0000"
            />
          </div>

          <Input
            label="Especialidad de Enseñanza"
            name="specialty"
            required
            value={formSpecialty}
            onChange={(e) => setFormSpecialty(e.target.value)}
            error={errors.specialty}
            placeholder="Ej: Desarrollo de Aplicaciones Web"
          />

          <Input
            label="Correo Electrónico Institucional"
            name="email"
            type="email"
            required
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
            error={errors.email}
            placeholder="docente@utm.com"
          />

          <div className="border-t border-slate-100 pt-4 flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {isEditMode ? 'Guardar Cambios' : 'Registrar'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Confirmación de Eliminación"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            ¿Está seguro de que desea eliminar a este docente? Esta acción liberará la docencia de todas las materias asignadas a su cargo.
          </p>
          <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">
            <Button variant="secondary" onClick={() => setDeleteConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Eliminar Definitivamente
            </Button>
          </div>
        </div>
      </Modal>

      {/* Toast Alert */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

    </div>
  );
}
