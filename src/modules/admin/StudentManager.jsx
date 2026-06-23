import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Modal } from '../../components/shared/Modal';
import { Input } from '../../components/shared/Input';
import { Toast } from '../../components/shared/Toast';
import { Plus, Edit2, Trash2, Search, GraduationCap } from 'lucide-react';

export default function StudentManager() {
  useDocumentTitle('Administrador');
  const { students, addStudent, updateStudent, deleteStudent } = useData();

  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formStudentId, setFormStudentId] = useState('');
  const [formCareer, setFormCareer] = useState('Ingeniería en Computación');
  const [formYear, setFormYear] = useState('1er año');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [errors, setErrors] = useState({});

  // Deletion state
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Filtering
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.includes(searchTerm) ||
    student.career.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const careerOptions = [
    { value: 'Ingeniería en Computación', label: 'Ingeniería en Computación' },
    { value: 'Ingeniería Electrónica', label: 'Ingeniería Electrónica' },
    { value: 'Ingeniería Industrial', label: 'Ingeniería Industrial' },
    { value: 'Ingeniería Civil', label: 'Ingeniería Civil' },
    { value: 'Ingeniería Mecánica', label: 'Ingeniería Mecánica' }
  ];

  const yearOptions = [
    { value: '1er año', label: '1er año' },
    { value: '2do año', label: '2do año' },
    { value: '3er año', label: '3er año' },
    { value: '4to año', label: '4to año' },
    { value: '5to año', label: '5to año' }
  ];

  const openAddModal = () => {
    setIsEditMode(false);
    setFormName('');
    setFormStudentId('');
    setFormCareer('Ingeniería en Computación');
    setFormYear('1er año');
    setFormEmail('');
    setFormPhone('');
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setIsEditMode(true);
    setCurrentId(student.id);
    setFormName(student.name);
    setFormStudentId(student.studentId);
    setFormCareer(student.career);
    setFormYear(student.year);
    setFormEmail(student.email);
    setFormPhone(student.phone);
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formName.trim()) tempErrors.name = 'El nombre es obligatorio.';
    if (!formStudentId.trim()) tempErrors.studentId = 'El carné es obligatorio.';
    if (!formEmail.trim()) {
      tempErrors.email = 'El correo es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formEmail)) {
      tempErrors.email = 'El formato del correo es inválido.';
    }
    if (!formPhone.trim()) tempErrors.phone = 'El teléfono es obligatorio.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const studentData = {
      name: formName,
      studentId: formStudentId,
      career: formCareer,
      year: formYear,
      email: formEmail,
      phone: formPhone
    };

    if (isEditMode) {
      updateStudent(currentId, studentData);
      setToast({ show: true, message: 'Estudiante actualizado con éxito.', type: 'success' });
    } else {
      addStudent(studentData);
      setToast({ show: true, message: 'Estudiante agregado con éxito.', type: 'success' });
    }

    setModalOpen(false);
  };

  const handleDeleteClick = (id) => {
    setIdToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    deleteStudent(idToDelete);
    setDeleteConfirmOpen(false);
    setToast({ show: true, message: 'Estudiante eliminado del sistema.', type: 'info' });
  };

  return (
    <div className="space-y-6">
      
      {/* Header title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Gestión de Estudiantes</h2>
          <p className="text-xs text-slate-500 mt-1">
            Administra expedientes, carreras e información de contacto de alumnos.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal} className="text-xs py-2 font-bold shadow-md shadow-blue-500/10">
          <Plus size={16} className="mr-1.5" />
          Registrar Estudiante
        </Button>
      </div>

      {/* Filter and Search box */}
      <Card bodyClassName="flex items-center gap-3 p-4">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Buscar estudiante por nombre, carné o carrera..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm outline-none placeholder-slate-400 bg-transparent text-slate-700"
        />
      </Card>

      {/* Students Table */}
      <Table
        headers={['Carné', 'Nombre Completo', 'Carrera', 'Año', 'Email', 'Acciones']}
        data={filteredStudents}
        itemsPerPage={5}
        emptyMessage="No se encontraron estudiantes para mostrar."
        renderRow={(student) => (
          <tr key={student.id} className="hover:bg-slate-50/50">
            <td className="px-6 py-4 font-bold text-xs text-slate-500">{student.studentId}</td>
            <td className="px-6 py-4 font-semibold text-slate-800">{student.name}</td>
            <td className="px-6 py-4 text-xs font-semibold text-slate-600">{student.career}</td>
            <td className="px-6 py-4 text-xs text-slate-500 font-medium">{student.year}</td>
            <td className="px-6 py-4 text-xs text-slate-600 font-medium">{student.email}</td>
            <td className="px-6 py-4 flex gap-2">
              <button
                onClick={() => openEditModal(student)}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition-colors"
                title="Editar Alumno"
              >
                <Edit2 size={13} />
              </button>
              <button
                onClick={() => handleDeleteClick(student.id)}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-rose-600 transition-colors"
                title="Eliminar Alumno"
              >
                <Trash2 size={13} />
              </button>
            </td>
          </tr>
        )}
      />

      {/* Add / Edit Form Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditMode ? 'Editar Expediente de Alumno' : 'Registrar Nuevo Estudiante'}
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
              label="Carné / Matrícula"
              name="studentId"
              required
              value={formStudentId}
              onChange={(e) => setFormStudentId(e.target.value)}
              error={errors.studentId}
              placeholder="Ej: 20240001"
            />
            <Input
              label="Teléfono"
              name="phone"
              required
              value={formPhone}
              onChange={(e) => setFormPhone(e.target.value)}
              error={errors.phone}
              placeholder="Ej: +506 8888-8888"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Carrera"
              name="career"
              type="select"
              required
              options={careerOptions}
              value={formCareer}
              onChange={(e) => setFormCareer(e.target.value)}
            />
            <Input
              label="Nivel / Año"
              name="year"
              type="select"
              required
              options={yearOptions}
              value={formYear}
              onChange={(e) => setFormYear(e.target.value)}
            />
          </div>

          <Input
            label="Correo Electrónico"
            name="email"
            type="email"
            required
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
            error={errors.email}
            placeholder="correo@ejemplo.com"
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

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Confirmación de Eliminación"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            ¿Está seguro de que desea eliminar a este estudiante? Esta acción no se puede deshacer y retirará al estudiante de todos los cursos matriculados.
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
