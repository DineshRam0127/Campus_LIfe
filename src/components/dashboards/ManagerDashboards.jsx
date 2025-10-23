import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  CheckSquare,
  TrendingUp,
  Award,
  DollarSign,
  FileText,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';
import { useAuth } from '../../context/AuthContext';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const isStaffManager = user?.role === 'staff_manager';
  const isWorkerManager = user?.role === 'worker_manager';
  const isEventManager = user?.role === 'event_manager';

  const getMenuItems = () => {
    const baseItems = [
      {
        icon: <LayoutDashboard className="w-5 h-5" />,
        label: 'Overview',
        active: activeTab === 'overview',
        onClick: () => setActiveTab('overview'),
      },
    ];

    if (isStaffManager) {
      baseItems.push(
        {
          icon: <Users className="w-5 h-5" />,
          label: 'Manage Faculty',
          active: activeTab === 'management',
          onClick: () => setActiveTab('management'),
        },
        {
          icon: <CheckSquare className="w-5 h-5" />,
          label: 'Leave Approvals',
          active: activeTab === 'approvals',
          onClick: () => setActiveTab('approvals'),
        },
        {
          icon: <TrendingUp className="w-5 h-5" />,
          label: 'Performance',
          active: activeTab === 'reports',
          onClick: () => setActiveTab('reports'),
        }
      );
    } else if (isWorkerManager) {
      baseItems.push(
        {
          icon: <Users className="w-5 h-5" />,
          label: 'Manage Workers',
          active: activeTab === 'management',
          onClick: () => setActiveTab('management'),
        },
        {
          icon: <CheckSquare className="w-5 h-5" />,
          label: 'Tasks & Attendance',
          active: activeTab === 'approvals',
          onClick: () => setActiveTab('approvals'),
        },
        {
          icon: <DollarSign className="w-5 h-5" />,
          label: 'Payroll',
          active: activeTab === 'reports',
          onClick: () => setActiveTab('reports'),
        }
      );
    } else if (isEventManager) {
      baseItems.push(
        {
          icon: <Calendar className="w-5 h-5" />,
          label: 'Manage Events',
          active: activeTab === 'management',
          onClick: () => setActiveTab('management'),
        },
        {
          icon: <CheckSquare className="w-5 h-5" />,
          label: 'Approvals',
          active: activeTab === 'approvals',
          onClick: () => setActiveTab('approvals'),
        },
        {
          icon: <FileText className="w-5 h-5" />,
          label: 'Reports',
          active: activeTab === 'reports',
          onClick: () => setActiveTab('reports'),
        }
      );
    }

    return baseItems;
  };

  const mockFacultyData = [
    { id: '1', name: 'Dr. Jane Smith', courses: 3, students: 125, avgRating: 4.5, workload: 'optimal' },
    { id: '2', name: 'Prof. John Doe', courses: 4, students: 165, avgRating: 4.2, workload: 'high' },
    { id: '3', name: 'Dr. Mary Johnson', courses: 2, students: 85, avgRating: 4.8, workload: 'low' },
  ];

  const mockWorkerData = [
    { id: '1', name: 'Mike Worker', department: 'Maintenance', attendance: 95, tasksCompleted: 28, rating: 'excellent' },
    { id: '2', name: 'Sarah Brown', department: 'Cleaning', attendance: 92, tasksCompleted: 32, rating: 'good' },
    { id: '3', name: 'Tom Wilson', department: 'Security', attendance: 98, tasksCompleted: 30, rating: 'excellent' },
  ];

  const mockEvents = [
    { id: '1', title: 'Tech Fest 2024', type: 'technical', date: '2024-03-25', status: 'pending_approval', budget: 50000 },
    { id: '2', title: 'Annual Sports Day', type: 'sports', date: '2024-04-10', status: 'approved', budget: 75000 },
    { id: '3', title: 'Cultural Night', type: 'cultural', date: '2024-04-15', status: 'draft', budget: 40000 },
  ];

  const mockLeaveRequests = [
    { id: '1', name: 'Dr. Jane Smith', type: 'casual', dates: '2024-03-20 to 2024-03-21', status: 'pending', reason: 'Personal work' },
    { id: '2', name: 'Mike Worker', type: 'sick', dates: '2024-03-18', status: 'pending', reason: 'Medical checkup' },
  ];

  return (
    <DashboardLayout menuItems={getMenuItems()} notifications={4}>
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {isStaffManager ? 'Staff Manager Dashboard' :
               isWorkerManager ? 'Worker Manager Dashboard' :
               'Event Manager Dashboard'}
            </h3>
            <p className="text-gray-600">
              {isStaffManager ? 'Manage faculty workload and performance' :
               isWorkerManager ? 'Oversee worker operations and tasks' :
               'Organize and track college events'}
            </p>
          </div>

          {isStaffManager && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Faculty"
                  value="186"
                  icon={<Users className="w-6 h-6" />}
                  color="blue"
                />
                <StatCard
                  title="Pending Approvals"
                  value="5"
                  icon={<CheckSquare className="w-6 h-6" />}
                  color="orange"
                />
                <StatCard
                  title="Avg Performance"
                  value="4.5"
                  icon={<Award className="w-6 h-6" />}
                  color="green"
                />
                <StatCard
                  title="High Workload"
                  value="12"
                  icon={<TrendingUp className="w-6 h-6" />}
                  color="red"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Faculty Workload</h4>
                  <div className="space-y-3">
                    {mockFacultyData.map((faculty) => (
                      <div key={faculty.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-gray-900">{faculty.name}</h5>
                          <span className={`text-xs px-2 py-1 rounded ${
                            faculty.workload === 'high' ? 'bg-red-100 text-red-700' :
                            faculty.workload === 'optimal' ? 'bg-green-100 text-green-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {faculty.workload}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {faculty.courses} courses • {faculty.students} students • Rating: {faculty.avgRating}/5
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Pending Leave Requests</h4>
                  <div className="space-y-3">
                    {mockLeaveRequests.filter(r => r.status === 'pending').map((request) => (
                      <div key={request.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h5 className="font-medium text-gray-900">{request.name}</h5>
                            <p className="text-sm text-gray-600">{request.dates}</p>
                            <p className="text-sm text-gray-500 mt-1">{request.reason}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-2">
                          <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                            Approve
                          </button>
                          <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {isWorkerManager && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Workers"
                  value="48"
                  icon={<Users className="w-6 h-6" />}
                  color="blue"
                />
                <StatCard
                  title="Active Tasks"
                  value="24"
                  icon={<CheckSquare className="w-6 h-6" />}
                  color="orange"
                />
                <StatCard
                  title="Avg Attendance"
                  value="95%"
                  icon={<TrendingUp className="w-6 h-6" />}
                  color="green"
                />
                <StatCard
                  title="Pending Payroll"
                  value="3"
                  icon={<DollarSign className="w-6 h-6" />}
                  color="purple"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Worker Performance</h4>
                  <div className="space-y-3">
                    {mockWorkerData.map((worker) => (
                      <div key={worker.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h5 className="font-medium text-gray-900">{worker.name}</h5>
                            <p className="text-sm text-gray-600">{worker.department}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded ${
                            worker.rating === 'excellent' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {worker.rating}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Attendance: {worker.attendance}% • Tasks: {worker.tasksCompleted}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-left">
                      <CheckSquare className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Assign Task</span>
                    </button>
                    <button className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-left">
                      <TrendingUp className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">View Attendance</span>
                    </button>
                    <button className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-left">
                      <DollarSign className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Process Payroll</span>
                    </button>
                    <button className="p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition text-left">
                      <FileText className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Generate Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {isEventManager && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Events"
                  value="24"
                  icon={<Calendar className="w-6 h-6" />}
                  color="blue"
                />
                <StatCard
                  title="Pending Approval"
                  value="3"
                  icon={<CheckSquare className="w-6 h-6" />}
                  color="orange"
                />
                <StatCard
                  title="Upcoming Events"
                  value="8"
                  icon={<Calendar className="w-6 h-6" />}
                  color="green"
                />
                <StatCard
                  title="Total Budget"
                  value="₹5L"
                  icon={<DollarSign className="w-6 h-6" />}
                  color="purple"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Upcoming Events</h4>
                  <div className="space-y-3">
                    {mockEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h5 className="font-medium text-gray-900">{event.title}</h5>
                            <p className="text-sm text-gray-600">{event.date} • ₹{event.budget.toLocaleString()}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded capitalize ${
                            event.status === 'approved' ? 'bg-green-100 text-green-700' :
                            event.status === 'pending_approval' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {event.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-left">
                      <Calendar className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Create Event</span>
                    </button>
                    <button className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-left">
                      <CheckSquare className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Approve Events</span>
                    </button>
                    <button className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-left">
                      <FileText className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Submit Report</span>
                    </button>
                    <button className="p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition text-left">
                      <DollarSign className="w-5 h-5 mb-2" />
                      <span className="font-medium text-sm">Budget Review</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'management' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {isStaffManager ? 'Faculty Management' :
               isWorkerManager ? 'Worker Management' :
               'Event Management'}
            </h3>
            <p className="text-gray-600">
              {isStaffManager ? 'Manage faculty assignments and workload' :
               isWorkerManager ? 'Assign tasks and monitor worker performance' :
               'Create and manage college events'}
            </p>
          </div>

          {isEventManager && (
            <div className="grid gap-4">
              {mockEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{event.title}</h4>
                      <p className="text-sm text-gray-600">
                        {event.type} • {event.date} • Budget: ₹{event.budget.toLocaleString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 text-sm rounded capitalize ${
                      event.status === 'approved' ? 'bg-green-100 text-green-700' :
                      event.status === 'pending_approval' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {event.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      View Details
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      Edit Event
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'approvals' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Pending Approvals</h3>
            <p className="text-gray-600">Review and approve requests</p>
          </div>

          <div className="grid gap-4">
            {mockLeaveRequests.filter(r => r.status === 'pending').map((request) => (
              <div key={request.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{request.name}</h4>
                    <p className="text-sm text-gray-600 capitalize">{request.type} Leave</p>
                    <p className="text-sm text-gray-600">{request.dates}</p>
                    <p className="text-sm text-gray-500 mt-2">Reason: {request.reason}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reports' && isEventManager && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Event Reports</h3>
            <p className="text-gray-600">Post-event analysis and reports</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-center py-8">Submit post-event reports for completed events</p>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
