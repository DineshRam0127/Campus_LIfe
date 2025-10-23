import { useState } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  DollarSign,
  Calendar,
  FileText,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';

export default function WorkerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Overview',
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      icon: <CheckSquare className="w-5 h-5" />,
      label: 'My Tasks',
      active: activeTab === 'tasks',
      onClick: () => setActiveTab('tasks'),
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: 'Attendance',
      active: activeTab === 'attendance',
      onClick: () => setActiveTab('attendance'),
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      label: 'Payroll',
      active: activeTab === 'payroll',
      onClick: () => setActiveTab('payroll'),
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Leave Requests',
      active: activeTab === 'leave',
      onClick: () => setActiveTab('leave'),
    },
  ];

  const mockTasks = [
    { id: '1', title: 'Repair Lab 3 AC', priority: 'high', status: 'in_progress', dueDate: '2024-03-18' },
    { id: '2', title: 'Clean Library Reading Hall', priority: 'medium', status: 'pending', dueDate: '2024-03-19' },
    { id: '3', title: 'Inspect Electrical Wiring Building A', priority: 'high', status: 'pending', dueDate: '2024-03-20' },
    { id: '4', title: 'Maintain Garden Area', priority: 'low', status: 'completed', dueDate: '2024-03-15' },
  ];

  const mockAttendance = [
    { date: '2024-03-18', status: 'present', checkIn: '09:00 AM', checkOut: '05:30 PM' },
    { date: '2024-03-17', status: 'present', checkIn: '09:05 AM', checkOut: '05:25 PM' },
    { date: '2024-03-16', status: 'present', checkIn: '08:58 AM', checkOut: '05:35 PM' },
    { date: '2024-03-15', status: 'present', checkIn: '09:02 AM', checkOut: '05:28 PM' },
  ];

  const mockPayroll = [
    { month: 'February 2024', baseSalary: 25000, deductions: 2000, bonuses: 1000, netSalary: 24000, status: 'paid' },
    { month: 'January 2024', baseSalary: 25000, deductions: 2000, bonuses: 500, netSalary: 23500, status: 'paid' },
  ];

  const mockLeaveRequests = [
    { id: '1', type: 'sick', startDate: '2024-03-25', endDate: '2024-03-26', status: 'pending', reason: 'Medical checkup' },
    { id: '2', type: 'casual', startDate: '2024-03-10', endDate: '2024-03-10', status: 'approved', reason: 'Personal work' },
  ];

  return (
    <DashboardLayout menuItems={menuItems} notifications={2}>
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Worker Dashboard</h3>
            <p className="text-gray-600">Track your tasks and work information</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Pending Tasks"
              value="2"
              icon={<CheckSquare className="w-6 h-6" />}
              color="orange"
            />
            <StatCard
              title="Completed Tasks"
              value="1"
              icon={<CheckSquare className="w-6 h-6" />}
              color="green"
            />
            <StatCard
              title="This Month Attendance"
              value="95%"
              icon={<Clock className="w-6 h-6" />}
              color="blue"
            />
            <StatCard
              title="Leave Balance"
              value="8 days"
              icon={<Calendar className="w-6 h-6" />}
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Today's Tasks</h4>
              <div className="space-y-3">
                {mockTasks.filter(t => t.status !== 'completed').slice(0, 3).map((task) => (
                  <div key={task.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-gray-900">{task.title}</h5>
                      <span className={`text-xs px-2 py-1 rounded ${
                        task.priority === 'high' ? 'bg-red-100 text-red-700' :
                        task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Due: {task.dueDate}</p>
                    <button className="mt-2 text-sm text-blue-600 hover:underline">
                      {task.status === 'in_progress' ? 'Update Status' : 'Start Task'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Recent Attendance</h4>
              <div className="space-y-3">
                {mockAttendance.slice(0, 4).map((record, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{record.date}</p>
                      <p className="text-sm text-gray-600">{record.checkIn} - {record.checkOut}</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded capitalize">
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-4">Latest Payroll</h4>
            {mockPayroll.slice(0, 1).map((payroll, idx) => (
              <div key={idx} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Base Salary</p>
                  <p className="text-xl font-bold text-gray-900">₹{payroll.baseSalary.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Deductions</p>
                  <p className="text-xl font-bold text-red-600">-₹{payroll.deductions.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Bonuses</p>
                  <p className="text-xl font-bold text-green-600">+₹{payroll.bonuses.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-600 mb-1">Net Salary</p>
                  <p className="text-xl font-bold text-blue-900">₹{payroll.netSalary.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">My Tasks</h3>
            <p className="text-gray-600">View and manage your assigned tasks</p>
          </div>

          <div className="flex gap-3 mb-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">All</button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">Pending</button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">In Progress</button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">Completed</button>
          </div>

          <div className="grid gap-4">
            {mockTasks.map((task) => (
              <div key={task.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{task.title}</h4>
                    <p className="text-sm text-gray-600">Due: {task.dueDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 text-xs rounded ${
                      task.priority === 'high' ? 'bg-red-100 text-red-700' :
                      task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {task.priority}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded capitalize ${
                      task.status === 'completed' ? 'bg-green-100 text-green-700' :
                      task.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  {task.status !== 'completed' && (
                    <>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        {task.status === 'pending' ? 'Start Task' : 'Mark Complete'}
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                        View Details
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Attendance Records</h3>
            <p className="text-gray-600">View your attendance history</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Check In</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Check Out</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockAttendance.map((record, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{record.date}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded capitalize">
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.checkIn}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.checkOut}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">8.5 hrs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'payroll' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Payroll Information</h3>
            <p className="text-gray-600">View your salary and payment history</p>
          </div>

          <div className="grid gap-4">
            {mockPayroll.map((payroll, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">{payroll.month}</h4>
                  <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded capitalize">
                    {payroll.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Base Salary</p>
                    <p className="text-lg font-bold text-gray-900">₹{payroll.baseSalary.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Deductions</p>
                    <p className="text-lg font-bold text-red-600">-₹{payroll.deductions.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Bonuses</p>
                    <p className="text-lg font-bold text-green-600">+₹{payroll.bonuses.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-600 mb-1">Net Salary</p>
                    <p className="text-lg font-bold text-blue-900">₹{payroll.netSalary.toLocaleString()}</p>
                  </div>
                </div>
                <button className="mt-4 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Download Payslip
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'leave' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Leave Requests</h3>
              <p className="text-gray-600">Apply and track your leave applications</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Request Leave
            </button>
          </div>

          <div className="grid gap-4">
            {mockLeaveRequests.map((leave) => (
              <div key={leave.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900 capitalize">{leave.type} Leave</h4>
                      <span className={`px-2 py-1 text-xs rounded capitalize ${
                        leave.status === 'approved' ? 'bg-green-100 text-green-700' :
                        leave.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {leave.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      {leave.startDate} to {leave.endDate}
                    </p>
                    <p className="text-sm text-gray-600">Reason: {leave.reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
