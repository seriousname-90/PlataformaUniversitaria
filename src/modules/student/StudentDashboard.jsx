import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/shared/Card';
import { BookOpen, Calendar, AlertTriangle, CreditCard, Award, User, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  useDocumentTitle('Estudiante');
  const { user } = useAuth();
  const { students, courses, payments, grades } = useData();

  // Find the student object corresponding to the logged in user
  const currentStudent = students.find((s) => s.email === user.email);

  if (!currentStudent) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-500">No se encontraron datos del estudiante.</p>
      </div>
    );
  }

  // Get enrolled courses details
  const enrolledCoursesList = courses.filter((c) =>
    currentStudent.enrolledCourses.includes(c.id)
  );

  // Get financial summary
  const studentPayments = payments.filter((p) => p.studentId === currentStudent.id);
  const totalPaid = studentPayments
    .filter((p) => p.status === 'Pagado')
    .reduce((sum, p) => sum + p.amount, 0);
  const totalOwed = studentPayments
    .filter((p) => p.status === 'Pendiente')
    .reduce((sum, p) => sum + p.amount, 0);
  const balance = -totalOwed;

  // Get pending task notification counts
  const pendingGradesCount = grades.filter(
    (g) => g.studentId === currentStudent.id && g.status === 'Pendiente'
  ).length;

  // Simple day list to simulate classes today
  // Ana has classes: Monday (IC-4810), Tuesday (IC-4601), Wednesday (MA-1002), Friday (PR-3001)
  const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const todayName = daysOfWeek[new Date().getDay()];
  const classesToday = enrolledCoursesList.filter((c) => c.weekday === todayName);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-md border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">¡Bienvenido, {currentStudent.name}!</h2>
          <p className="text-xs md:text-sm text-slate-300 mt-1 font-medium">
            Matrícula: {currentStudent.studentId} • {currentStudent.career} • {currentStudent.year}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-2 rounded-xl text-center">
          <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">Período Activo</span>
          <p className="text-sm font-bold mt-0.5">I Semestre 2026</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Enrolled Courses Card */}
        <Card
          className="hover:scale-[1.01] transition-transform duration-200"
          bodyClassName="flex items-center gap-4"
        >
          <div className="bg-blue-100 text-blue-600 p-3.5 rounded-xl">
            <BookOpen size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Cursos Matriculados</span>
            <span className="text-2xl font-extrabold text-slate-800">{currentStudent.enrolledCourses.length}</span>
            <Link to="/student/enrollment" className="text-xs text-blue-600 font-medium block mt-1 hover:underline">
              Gestionar matrícula →
            </Link>
          </div>
        </Card>

        {/* Balance Card */}
        <Card
          className="hover:scale-[1.01] transition-transform duration-200"
          bodyClassName="flex items-center gap-4"
        >
          <div className={`p-3.5 rounded-xl ${totalOwed > 0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
            <CreditCard size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Saldo Pendiente</span>
            <span className={`text-2xl font-extrabold ${totalOwed > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {formatCurrency(totalOwed)}
            </span>
            <Link to="/student/account" className="text-xs text-blue-600 font-medium block mt-1 hover:underline">
              Ver estado de cuenta →
            </Link>
          </div>
        </Card>

        {/* Alerts & Pending Tasks Card */}
        <Card
          className="hover:scale-[1.01] transition-transform duration-200"
          bodyClassName="flex items-center gap-4"
        >
          <div className={`p-3.5 rounded-xl ${totalOwed > 0 || pendingGradesCount > 0 ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'}`}>
            <Bell size={24} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Notificaciones</span>
            <span className="text-lg font-bold text-slate-700">
              {totalOwed > 0 || pendingGradesCount > 0 ? 'Acciones requeridas' : 'Todo al día'}
            </span>
            <span className="text-xs text-slate-500 block mt-0.5">
              {totalOwed > 0 ? '• Pago pendiente • ' : ''} {pendingGradesCount > 0 ? 'Evaluaciones pendientes' : ''}
            </span>
          </div>
        </Card>

      </div>

      {/* Main Sections: Upcoming Classes & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Classes */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="text-blue-600" size={20} />
            Clases de Hoy
          </h3>

          <div className="grid gap-4">
            {classesToday.length > 0 ? (
              classesToday.map((c) => (
                <div
                  key={c.id}
                  className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full font-bold uppercase">
                      {c.code}
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm mt-1">{c.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Aula: {c.classroom}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                      {c.time}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border border-dashed border-slate-200 p-6 rounded-xl text-center text-slate-500">
                <p className="text-sm font-medium">No tienes lecciones programadas para hoy.</p>
                <Link to="/student/schedule" className="text-xs text-blue-600 hover:underline mt-1 inline-block">
                  Ver horario completo
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info - Reminders */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <AlertTriangle className="text-amber-500" size={20} />
            Avisos Importantes
          </h3>

          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs space-y-4">
            {totalOwed > 0 && (
              <div className="flex gap-3">
                <div className="bg-amber-50 text-amber-600 p-2 h-fit rounded-lg">
                  <CreditCard size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Pendiente de pago</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tienes una cuota del ciclo lectivo pendiente de cancelar ({formatCurrency(totalOwed)}).
                  </p>
                  <Link to="/student/account" className="text-xs text-amber-600 hover:underline font-bold mt-1.5 inline-block">
                    Realizar pago
                  </Link>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <div className="bg-blue-50 text-blue-600 p-2 h-fit rounded-lg">
                <Award size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Cierre de período</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  El período académico actual finaliza pronto. Asegúrate de que tus notas estén ingresadas.
                </p>
                <Link to="/student/grades" className="text-xs text-blue-600 hover:underline font-bold mt-1.5 inline-block">
                  Ver calificaciones
                </Link>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="bg-slate-50 text-slate-600 p-2 h-fit rounded-lg">
                <User size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Matrícula II Semestre 2026</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  La prematrícula del próximo ciclo abrirá el próximo mes. Mantén al día tus datos personales.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
