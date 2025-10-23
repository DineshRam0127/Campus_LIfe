import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import AdminDashboard from './components/dashboards/AdminDashboard';
import StudentDashboard from './components/dashboards/StudentDashboard';
import FacultyDashboard from './components/dashboards/FacultyDashboard';
import WorkerDashboard from './components/dashboards/WorkerDashboard';
import ManagerDashboard from './components/dashboards/ManagerDashboards';

function App() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Login />;
  }

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'student':
      return <StudentDashboard />;
    case 'faculty':
      return <FacultyDashboard />;
    case 'worker':
      return <WorkerDashboard />;
    case 'staff_manager':
    case 'worker_manager':
    case 'event_manager':
      return <ManagerDashboard />;
    default:
      return <Login />;
  }
}

export default App;
