import { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  FileText,
  DollarSign,
  Award,
  Upload,
  Download,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Overview',
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      label: 'Attendance',
      active: activeTab === 'attendance',
      onClick: () => setActiveTab('attendance'),
    },
    {
      icon: <Award className="w-5 h-5" />,
      label: 'Marks',
      active: activeTab === 'marks',
      onClick: () => setActiveTab('marks'),
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: 'Assignments',
      active: activeTab === 'assignments',
      onClick: () => setActiveTab('assignments'),
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Timetable',
      active: activeTab === 'timetable',
      onClick: () => setActiveTab('timetable'),
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      label: 'Fees',
      active: activeTab === 'fees',
      onClick: () => setActiveTab('fees'),
    },
  ];

  const mockAttendance = [
    { course: 'Data Structures', present: 28, total: 30, percentage: 93 },
    { course: 'Algorithms', present: 25, total: 30, percentage: 83 },
    { course: 'Database Systems', present: 27, total: 30, percentage: 90 },
    { course: 'Web Development', present: 29, total: 30, percentage: 97 },
  ];

  const mockMarks = [
    { course: 'Data Structures', exam: 'Midterm', obtained: 85, total: 100 },
    { course: 'Algorithms', exam: 'Midterm', obtained: 78, total: 100 },
    { course: 'Database Systems', exam: 'Quiz 1', obtained: 19, total: 20 },
    { course: 'Web Development', exam: 'Assignment', obtained: 95, total: 100 },
  ];

  const mockAssignments = [
    { id: '1', title: 'Binary Tree Implementation', course: 'Data Structures', dueDate: '2024-03-20', status: 'pending' },
    { id: '2', title: 'Sorting Algorithms Report', course: 'Algorithms', dueDate: '2024-03-18', status: 'submitted' },
    { id: '3', title: 'Database Design Project', course: 'Database Systems', dueDate: '2024-03-25', status: 'pending' },
  ];

  const mockTimetable = [
    { day: 'Monday', slots: [
      { time: '9:00-10:00', course: 'Data Structures', room: 'Room 101' },
      { time: '10:00-11:00', course: 'Algorithms', room: 'Room 102' },
      { time: '2:00-3:00', course: 'Lab - DS', room: 'Lab 1' },
    ]},
    { day: 'Tuesday', slots: [
      { time: '9:00-10:00', course: 'Database Systems', room: 'Room 201' },
      { time: '11:00-12:00', course: 'Web Development', room: 'Room 103' },
    ]},
    { day: 'Wednesday', slots: [
      { time: '9:00-10:00', course: 'Data Structures', room: 'Room 101' },
      { time: '2:00-4:00', course: 'Lab - Web Dev', room: 'Lab 2' },
    ]},
  ];

  const mockFees = [
    { semester: 'Fall 2024', amount: 50000, dueDate: '2024-08-15', status: 'paid' },
    { semester: 'Spring 2024', amount: 50000, dueDate: '2024-03-15', status: 'pending' },
  ];

  return (
    <DashboardLayout menuItems={menuItems} notifications={3}>
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Student Dashboard</h3>
            <p className="text-gray-600">Welcome back! Here's your academic overview</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Overall Attendance"
              value="91%"
              icon={<BookOpen className="w-6 h-6" />}
              color="green"
            />
            <StatCard
              title="Average GPA"
              value="8.5"
              icon={<Award className="w-6 h-6" />}
              color="blue"
            />
            <StatCard
              title="Pending Assignments"
              value="2"
              icon={<FileText className="w-6 h-6" />}
              color="orange"
            />
            <StatCard
              title="Fee Status"
              value="Pending"
              icon={<DollarSign className="w-6 h-6" />}
              color="red"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Recent Marks</h4>
              <div className="space-y-3">
                {mockMarks.slice(0, 3).map((mark, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{mark.course}</p>
                      <p className="text-sm text-gray-600">{mark.exam}</p>
                    </div>
                    <span className="text-lg font-bold text-blue-600">
                      {mark.obtained}/{mark.total}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Upcoming Deadlines</h4>
              <div className="space-y-3">
                {mockAssignments.filter(a => a.status === 'pending').map((assignment) => (
                  <div key={assignment.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-gray-900">{assignment.title}</h5>
                      <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded">
                        Due Soon
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{assignment.course}</p>
                    <p className="text-xs text-gray-500 mt-1">Due: {assignment.dueDate}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Attendance Records</h3>
            <p className="text-gray-600">Track your class attendance</p>
          </div>

          <div className="grid gap-4">
            {mockAttendance.map((record, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">{record.course}</h4>
                  <span className={`text-lg font-bold ${
                    record.percentage >= 75 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {record.percentage}%
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Present: {record.present}</span>
                  <span>Total: {record.total}</span>
                  <span>Absent: {record.total - record.present}</span>
                </div>
                <div className="mt-3 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      record.percentage >= 75 ? 'bg-green-600' : 'bg-red-600'
                    }`}
                    style={{ width: `${record.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'marks' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Marks & Grades</h3>
            <p className="text-gray-600">View your academic performance</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Course</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Exam Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Marks</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Percentage</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockMarks.map((mark, idx) => {
                  const percentage = (mark.obtained / mark.total) * 100;
                  const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B+' : 'B';
                  return (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{mark.course}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{mark.exam}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {mark.obtained}/{mark.total}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{percentage.toFixed(1)}%</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded ${
                          percentage >= 80 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Assignments</h3>
            <p className="text-gray-600">Submit and track your assignments</p>
          </div>

          <div className="grid gap-4">
            {mockAssignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{assignment.title}</h4>
                    <p className="text-sm text-gray-600">{assignment.course}</p>
                    <p className="text-sm text-gray-500 mt-1">Due: {assignment.dueDate}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full ${
                    assignment.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                  </span>
                </div>
                <div className="flex gap-3">
                  {assignment.status === 'pending' ? (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Submit
                    </button>
                  ) : (
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Submission
                    </button>
                  )}
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Class Timetable</h3>
            <p className="text-gray-600">Your weekly schedule</p>
          </div>

          <div className="grid gap-4">
            {mockTimetable.map((day, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">{day.day}</h4>
                <div className="space-y-3">
                  {day.slots.map((slot, slotIdx) => (
                    <div key={slotIdx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium text-gray-700 min-w-[100px]">
                        {slot.time}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{slot.course}</p>
                        <p className="text-sm text-gray-600">{slot.room}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'fees' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Fee Management</h3>
            <p className="text-gray-600">View and pay your fees</p>
          </div>

          <div className="grid gap-4">
            {mockFees.map((fee, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{fee.semester}</h4>
                    <p className="text-2xl font-bold text-gray-900">₹{fee.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1">Due Date: {fee.dueDate}</p>
                  </div>
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    fee.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {fee.status === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                </div>
                {fee.status === 'pending' && (
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Pay Now
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
