import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Calendar,
  Upload,
  CheckCircle,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';

export default function FacultyDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showMarkAttendance, setShowMarkAttendance] = useState(false);
  const [showUploadMaterial, setShowUploadMaterial] = useState(false);

  const menuItems = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Overview',
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Students',
      active: activeTab === 'students',
      onClick: () => setActiveTab('students'),
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      label: 'Attendance',
      active: activeTab === 'attendance',
      onClick: () => setActiveTab('attendance'),
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      label: 'Study Materials',
      active: activeTab === 'materials',
      onClick: () => setActiveTab('materials'),
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: 'Assignments',
      active: activeTab === 'assignments',
      onClick: () => setActiveTab('assignments'),
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Schedule',
    },
  ];

  const mockCourses = [
    { id: '1', name: 'Data Structures', code: 'CS301', students: 45, avgAttendance: 88 },
    { id: '2', name: 'Algorithms', code: 'CS302', students: 42, avgAttendance: 85 },
    { id: '3', name: 'Database Systems', code: 'CS401', students: 48, avgAttendance: 91 },
  ];

  const mockStudents = [
    { id: '1', name: 'John Doe', studentId: 'CS2021001', attendance: 92, avgMarks: 85 },
    { id: '2', name: 'Jane Smith', studentId: 'CS2021002', attendance: 88, avgMarks: 78 },
    { id: '3', name: 'Mike Johnson', studentId: 'CS2021003', attendance: 95, avgMarks: 92 },
  ];

  const mockMaterials = [
    { id: '1', title: 'Introduction to Trees', course: 'Data Structures', uploadedDate: '2024-03-10', downloads: 42 },
    { id: '2', title: 'Sorting Algorithms PPT', course: 'Algorithms', uploadedDate: '2024-03-12', downloads: 38 },
    { id: '3', title: 'SQL Queries Guide', course: 'Database Systems', uploadedDate: '2024-03-15', downloads: 45 },
  ];

  const mockAssignments = [
    { id: '1', title: 'Binary Tree Implementation', course: 'Data Structures', dueDate: '2024-03-20', submissions: 35, total: 45 },
    { id: '2', title: 'Sorting Algorithms', course: 'Algorithms', dueDate: '2024-03-18', submissions: 40, total: 42 },
  ];

  return (
    <DashboardLayout menuItems={menuItems} notifications={8}>
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Faculty Dashboard</h3>
            <p className="text-gray-600">Manage your courses and students</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Students"
              value="135"
              icon={<Users className="w-6 h-6" />}
              color="blue"
            />
            <StatCard
              title="Courses Teaching"
              value="3"
              icon={<BookOpen className="w-6 h-6" />}
              color="green"
            />
            <StatCard
              title="Pending Submissions"
              value="12"
              icon={<FileText className="w-6 h-6" />}
              color="orange"
            />
            <StatCard
              title="Avg Attendance"
              value="88%"
              icon={<CheckCircle className="w-6 h-6" />}
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">My Courses</h4>
              <div className="space-y-3">
                {mockCourses.map((course) => (
                  <div key={course.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h5 className="font-medium text-gray-900">{course.name}</h5>
                        <p className="text-sm text-gray-600">{course.code}</p>
                      </div>
                      <span className="text-sm font-medium text-blue-600">
                        {course.students} students
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Avg Attendance: {course.avgAttendance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowMarkAttendance(true)}
                  className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-left"
                >
                  <CheckCircle className="w-5 h-5 mb-2" />
                  <span className="font-medium text-sm">Mark Attendance</span>
                </button>
                <button
                  onClick={() => setShowUploadMaterial(true)}
                  className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-left"
                >
                  <Upload className="w-5 h-5 mb-2" />
                  <span className="font-medium text-sm">Upload Material</span>
                </button>
                <button className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-left">
                  <FileText className="w-5 h-5 mb-2" />
                  <span className="font-medium text-sm">Create Assignment</span>
                </button>
                <button className="p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition text-left">
                  <Calendar className="w-5 h-5 mb-2" />
                  <span className="font-medium text-sm">Schedule Exam</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-4">Recent Assignments</h4>
            <div className="space-y-3">
              {mockAssignments.map((assignment) => (
                <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h5 className="font-medium text-gray-900">{assignment.title}</h5>
                    <p className="text-sm text-gray-600">{assignment.course} • Due: {assignment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{assignment.submissions}/{assignment.total}</p>
                    <p className="text-sm text-gray-600">Submissions</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Student Profiles</h3>
            <p className="text-gray-600">View and manage student information</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Student ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Attendance</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Avg Marks</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{student.studentId}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm ${
                        student.attendance >= 75 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.avgMarks}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:underline text-sm">View Profile</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Attendance Management</h3>
              <p className="text-gray-600">Mark and track student attendance</p>
            </div>
            <button
              onClick={() => setShowMarkAttendance(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Mark Attendance
            </button>
          </div>

          <div className="grid gap-4">
            {mockCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{course.name}</h4>
                    <p className="text-sm text-gray-600">{course.code}</p>
                  </div>
                  <span className="text-lg font-bold text-blue-600">{course.avgAttendance}%</span>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Mark Today
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    View History
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'materials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Study Materials</h3>
              <p className="text-gray-600">Upload and manage course materials</p>
            </div>
            <button
              onClick={() => setShowUploadMaterial(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload Material
            </button>
          </div>

          <div className="grid gap-4">
            {mockMaterials.map((material) => (
              <div key={material.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{material.title}</h4>
                    <p className="text-sm text-gray-600">{material.course}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Uploaded: {material.uploadedDate} • {material.downloads} downloads
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded text-blue-600">
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Assignments</h3>
              <p className="text-gray-600">Create and manage assignments</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Create Assignment
            </button>
          </div>

          <div className="grid gap-4">
            {mockAssignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{assignment.title}</h4>
                    <p className="text-sm text-gray-600">{assignment.course}</p>
                    <p className="text-sm text-gray-500 mt-1">Due: {assignment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">{assignment.submissions}</p>
                    <p className="text-sm text-gray-600">of {assignment.total} submitted</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    View Submissions
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    Edit Assignment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showMarkAttendance && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Mark Attendance</h3>
            <form className="space-y-4">
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select Course</option>
                {mockCourses.map((course) => (
                  <option key={course.id} value={course.id}>{course.name}</option>
                ))}
              </select>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                defaultValue={new Date().toISOString().split('T')[0]}
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowMarkAttendance(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUploadMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Upload Study Material</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select Course</option>
                {mockCourses.map((course) => (
                  <option key={course.id} value={course.id}>{course.name}</option>
                ))}
              </select>
              <textarea
                placeholder="Description"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click or drag file to upload</p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowUploadMaterial(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
