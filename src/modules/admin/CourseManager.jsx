import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { Table } from '../../components/shared/Table';
import { Button } from '../../components/shared/Button';
import { Modal } from '../../components/shared/Modal';
import { Input } from '../../components/shared/Input';
import { Toast } from '../../components/shared/Toast';
import { Plus, Edit2, Trash2, Search, BookOpen } from 'lucide-react';

export default function CourseManager() {
  useDocumentTitle('Administrador');
  const { courses, teachers, periods, addCourse, updateCourse, deleteCourse } = useData();

  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formCredits, setFormCredits] = useState(4);
  const [formSchedule, setFormSchedule] = useState('Lunes 6-9pm');
  const [formWeekday, setFormWeekday] = useState('monday');
  const [formTime, setFormTime] = useState('18:00 - 21:00');
  const [formClassroom, setFormClassroom] = useState('A-101');
  const [formTeacherId, setFormTeacherId] = useState('');
  const [formPeriodId, setFormPeriodId] = useState('');
  const [errors, setErrors] = useState({});

  // Delete State
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Filtering
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Teacher Options
  const teacherOptions = teachers.map((t) => ({
    value: t.id,
    label: t.name
  }));

  // Period Options
  const periodOptions = periods.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.isActive ? 'Activo' : 'Inactivo'})`
  }));

  const weekdayOptions = [
    { value: 'monday', label: 'Lunes' },
    { value: 'tuesday', label: 'Martes' },
    { value: 'wednesday', label: 'Miércoles' },
    { value: 'thursday', label: 'Jueves' },
    { value: 'friday', label: 'Viernes' }
  ];

  const openAddModal = () => {
    setIsEditMode(false);
    setFormName('');
    setFormCode('');
    setFormCredits(4);
    setFormSchedule('Lunes 6-9pm');
    setFormWeekday('monday');
    setFormTime('18:00 - 21:00');
    setFormClassroom('A-101');
    setFormTeacherId(teacherOptions[0]?.value || '');
    setFormPeriodId(periodOptions[0]?.value || '');
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (course) => {
    setIsEditMode(true);
    setCurrentId(course.id);
    setFormName(course.name);
    setFormCode(course.code);
    setFormCredits(course.credits);
    setFormSchedule(course.schedule);
    setFormWeekday(course.weekday || 'monday');
    setFormTime(course.time || '18:00 - 21:00');
    setFormClassroom(course.classroom);
    setFormTeacherId(course.teacherId);
    setFormPeriodId(course.periodId);
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formName.trim()) tempErrors.name = 'El nombre del curso es obligatorio.';
    if (!formCode.trim()) tempErrors.code = 'El código del curso es obligatorio.';
    if (!formClassroom.trim()) tempErrors.classroom = 'El aula es obligatoria.';
    if (!formSchedule.trim()) tempErrors.schedule = 'El horario descriptivo es obligatorio.';
    if (!formTime.trim()) tempErrors.time = 'El bloque horario es obligatorio.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const courseData = {
      name: formName,
      code: formCode,
      credits: parseInt(formCredits),
      schedule: formSchedule,
      weekday: formWeekday,
      time: formTime,
      classroom: formClassroom,
      teacherId: parseInt(formTeacherId),
      periodId: parseInt(formPeriodId)
    };

    if (isEditMode) {
      updateCourse(currentId, courseData);
      setToast({ show: true, message: 'Asignatura actualizada con éxito.', type: 'success' });
    } else {
      addCourse({ ...courseData, available: 30 });
      setToast({ show: true, message: 'Nueva asignatura creada con éxito.', type: 'success' });
    }

    setModalOpen(false);
  };

  const handleDeleteClick = (id) => {
    setIdToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    deleteCourse(idToDelete);
    setDeleteConfirmOpen(false);
    setToast({ show: true, message: 'Asignatura eliminada del sistema.', type: 'info' });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Gestión de Asignaturas</h2>
          <p className="text-xs text-slate-500 mt-1">
            Administra la oferta académica, asignación de docentes y horarios.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal} className="text-xs py-2 font-bold shadow-md shadow-blue-500/10">
          <Plus size={16} className="mr-1.5" />
          Crear Asignatura
        </Button>
      </div>

      {/* Search Filter */}
      <Card bodyClassName="flex items-center gap-3 p-4">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Buscar asignatura por nombre o código..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm outline-none placeholder-slate-400 bg-transparent text-slate-700"
        />
      </Card>

      {/* Courses Table */}
      <Table
        headers={['Código', 'Nombre Curso', 'Créditos', 'Docente Asignado', 'Período', 'Horario', 'Cupos', 'Acciones']}
        data={filteredCourses}
        itemsPerPage={5}
        emptyMessage="No se encontraron registros de asignaturas."
        renderRow={(course) => {
          const teacher = teachers.find((t) => t.id === course.teacherId);
          const period = periods.find((p) => p.id === course.periodId);
          
          return (
            <tr key={course.id} className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-xs text-slate-500">{course.code}</td>
              <td className="px-6 py-4 font-semibold text-slate-800">{course.name}</td>
              <td className="px-6 py-4 font-medium">{course.credits} cr.</td>
              <td className="px-6 py-4 text-xs font-semibold text-slate-700">{teacher ? teacher.name : 'No asignado'}</td>
              <td className="px-6 py-4 text-xs text-slate-500 font-bold">{period ? period.name : 'N/A'}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{course.schedule}</td>
              <td className="px-6 py-4 text-xs font-semibold">
                {course.enrolled} / {course.enrolled + course.available}
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button
                  onClick={() => openEditModal(course)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition-colors"
                  title="Editar Curso"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  onClick={() => handleDeleteClick(course.id)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-rose-600 transition-colors"
                  title="Eliminar Curso"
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
        title={isEditMode ? 'Editar Datos de Asignatura' : 'Registrar Nueva Asignatura'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <Input
                label="Nombre de Asignatura"
                name="name"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                error={errors.name}
                placeholder="Ej: Programación III"
              />
            </div>
            <div>
              <Input
                label="Código"
                name="code"
                required
                value={formCode}
                onChange={(e) => setFormCode(e.target.value)}
                error={errors.code}
                placeholder="Ej: IC-5001"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Input
                label="Créditos"
                name="credits"
                type="number"
                min="1"
                max="6"
                required
                value={formCredits}
                onChange={(e) => setFormCredits(e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <Input
                label="Aula"
                name="classroom"
                required
                value={formClassroom}
                onChange={(e) => setFormClassroom(e.target.value)}
                error={errors.classroom}
                placeholder="Ej: Lab-3 o A-102"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Input
                label="Día de la semana"
                name="weekday"
                type="select"
                required
                options={weekdayOptions}
                value={formWeekday}
                onChange={(e) => setFormWeekday(e.target.value)}
              />
            </div>
            <div>
              <Input
                label="Bloque Horario"
                name="time"
                required
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                error={errors.time}
                placeholder="Ej: 18:00 - 21:00"
              />
            </div>
            <div>
              <Input
                label="Horario Descriptivo"
                name="schedule"
                required
                value={formSchedule}
                onChange={(e) => setFormSchedule(e.target.value)}
                error={errors.schedule}
                placeholder="Ej: Lunes 6-9pm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Docente Asignado"
              name="teacherId"
              type="select"
              required
              options={teacherOptions}
              value={formTeacherId}
              onChange={(e) => setFormTeacherId(e.target.value)}
            />
            <Input
              label="Período Académico"
              name="periodId"
              type="select"
              required
              options={periodOptions}
              value={formPeriodId}
              onChange={(e) => setFormPeriodId(e.target.value)}
            />
          </div>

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
            ¿Está seguro de que desea eliminar esta asignatura? Se desmatriculará a todos los estudiantes inscritos en ella y se borrarán sus calificaciones asociadas.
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
