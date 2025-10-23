import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Megaphone,
  Calendar,
  BarChart3,
  Settings,
  UserPlus,
  Trash2,
  Edit,
  FileText,
  CheckSquare,
  Activity,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Modal toggles
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showReportsPanel, setShowReportsPanel] = useState(false);

  // Edit states
  const [editingUser, setEditingUser] = useState(null);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);

  // Mock data (replace with API data later)
  const [users, setUsers] = useState([
    { id: '1', name: 'John Student', email: 'john@campus.edu', role: 'student', department: 'Computer Science' },
    { id: '2', name: 'Dr. Jane Faculty', email: 'jane@campus.edu', role: 'faculty', department: 'Computer Science' },
    { id: '3', name: 'Mike Worker', email: 'mike@campus.edu', role: 'worker', department: 'Maintenance' },
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: '1', title: 'Mid-semester exams', content: 'Exams will begin from March 15th', priority: 'important', date: '2024-03-01' },
    { id: '2', title: 'Library Hours Extended', content: 'Library will be open 24/7 during exam week', priority: 'normal', date: '2024-03-05' },
  ]);

  const [events, setEvents] = useState([
    { id: 'e1', title: 'CodeFest 2025', date: '2025-10-23', location: 'Auditorium', status: 'upcoming', attendees: 120 },
    { id: 'e2', title: 'Tech Talk: AI Ethics', date: '2025-09-12', location: 'Seminar Hall', status: 'past', attendees: 85 },
  ]);

  const [reports, setReports] = useState([
    { id: 'r1', eventId: 'e2', title: 'AI Ethics - Post Report', createdAt: '2025-09-13', summary: 'Successful talk with 85 participants.' },
  ]);

  // ======= Menu Items =======
  const menuItems = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Overview',
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Manage Users',
      active: activeTab === 'users',
      onClick: () => setActiveTab('users'),
    },
    {
      icon: <Megaphone className="w-5 h-5" />,
      label: 'Announcements',
      active: activeTab === 'announcements',
      onClick: () => setActiveTab('announcements'),
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Events',
      active: activeTab === 'events',
      onClick: () => setActiveTab('events'),
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: 'Analytics',
      active: activeTab === 'analytics',
      onClick: () => setActiveTab('analytics'),
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: 'Settings',
      active: activeTab === 'settings',
      onClick: () => setActiveTab('settings'),
    },
  ];

  // ======= Handlers for Users =======
  const handleAddUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const role = form.role.value;
    const department = form.department.value.trim() || 'General';

    if (!name || !email || !role) return alert('Please fill required fields.');

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      role,
      department,
    };
    setUsers((prev) => [newUser, ...prev]);
    setShowAddUser(false);
    form.reset();
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowAddUser(true);
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const updated = {
      ...editingUser,
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      role: form.role.value,
      department: form.department.value.trim(),
    };
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    setEditingUser(null);
    setShowAddUser(false);
  };

  const handleDeleteUser = (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // ======= Handlers for Announcements =======
  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const content = form.content.value.trim();
    const priority = form.priority.value;

    if (!title || !content) return alert('Please fill required fields.');
    const newAnn = {
      id: Date.now().toString(),
      title,
      content,
      priority,
      date: new Date().toISOString().slice(0, 10),
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    setShowAddAnnouncement(false);
    form.reset();
  };

  const handleEditAnnouncement = (ann) => {
    setEditingAnnouncement(ann);
    setShowAddAnnouncement(true);
  };

  const handleUpdateAnnouncement = (e) => {
    e.preventDefault();
    const form = e.target;
    const updated = {
      ...editingAnnouncement,
      title: form.title.value.trim(),
      content: form.content.value.trim(),
      priority: form.priority.value,
    };
    setAnnouncements((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    setEditingAnnouncement(null);
    setShowAddAnnouncement(false);
  };

  const handleDeleteAnnouncement = (id) => {
    if (!confirm('Delete announcement?')) return;
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  // ======= Events & Reports =======
  const openCreateEvent = () => {
    setShowCreateEvent(true);
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const date = form.date.value;
    const location = form.location.value.trim();
    if (!title || !date) return alert('Please fill required fields.');

    const newEvent = {
      id: Date.now().toString(),
      title,
      date,
      location,
      status: new Date(date) > new Date() ? 'upcoming' : 'past',
      attendees: 0,
    };
    setEvents((prev) => [newEvent, ...prev]);
    setShowCreateEvent(false);
    form.reset();
  };

  const viewReports = () => {
    setShowReportsPanel(true);
    setActiveTab('events');
  };

  const handleGenerateReport = (eventId) => {
    const eventItem = events.find((ev) => ev.id === eventId);
    if (!eventItem) return alert('Event not found.');
    const newReport = {
      id: Date.now().toString(),
      eventId,
      title: `${eventItem.title} - Post Report`,
      createdAt: new Date().toISOString().slice(0, 10),
      summary: `Auto-generated report for ${eventItem.title}. Attendees: ${eventItem.attendees}`,
    };
    setReports((prev) => [newReport, ...prev]);
    alert('Report generated.');
  };

  // ======= Simple mock analytics data =======
  const analytics = {
    totalStudents: users.filter((u) => u.role === 'student').length || 2845,
    facultyCount: users.filter((u) => u.role === 'faculty').length || 186,
    departments: 12,
    activeEvents: events.filter((e) => e.status === 'upcoming').length,
    enrollmentTrend: [1200, 1450, 1600, 1750, 1845], // mock numbers
    deptDistribution: [
      { dept: 'CSE', count: 650 },
      { dept: 'ECE', count: 420 },
      { dept: 'ME', count: 320 },
      { dept: 'CE', count: 200 },
    ],
    attendanceAvg: 87, // percent
    eventParticipation: events.map((e) => ({ title: e.title, attendees: e.attendees || Math.floor(Math.random() * 150) })),
  };

  return (
    <DashboardLayout menuItems={menuItems} notifications={5}>
      {/* ========== Overview ========== */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Dashboard Overview</h3>
            <p className="text-gray-600">Manage your entire college from one place</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Students"
              value={analytics.totalStudents.toLocaleString()}
              icon={<Users className="w-6 h-6" />}
              color="blue"
              subtitle="+12% from last month"
            />
            <StatCard
              title="Faculty Members"
              value={analytics.facultyCount}
              icon={<Users className="w-6 h-6" />}
              color="green"
            />
            <StatCard
              title="Departments"
              value={analytics.departments}
              icon={<LayoutDashboard className="w-6 h-6" />}
              color="purple"
            />
            <StatCard
              title="Active Events"
              value={analytics.activeEvents}
              icon={<Calendar className="w-6 h-6" />}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Recent Announcements</h4>
              <div className="space-y-3">
                {announcements.length === 0 ? (
                  <div className="text-sm text-gray-500">No announcements yet.</div>
                ) : (
                  announcements.map((announcement) => (
                    <div key={announcement.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900">{announcement.title}</h5>
                          <p className="text-sm text-gray-600 mt-1">{announcement.content}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          announcement.priority === 'important' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {announcement.priority}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowAddUser(true)}
                  className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-left flex items-start gap-3"
                >
                  <UserPlus className="w-5 h-5 mt-1" />
                  <div>
                    <div className="font-medium text-sm">Add User</div>
                    <div className="text-xs text-gray-500">Create student/faculty/worker accounts</div>
                  </div>
                </button>
                <button
                  onClick={() => setShowAddAnnouncement(true)}
                  className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-left flex items-start gap-3"
                >
                  <Megaphone className="w-5 h-5 mt-1" />
                  <div>
                    <div className="font-medium text-sm">Post Announcement</div>
                    <div className="text-xs text-gray-500">Notify campus instantly</div>
                  </div>
                </button>
                <button
                  onClick={openCreateEvent}
                  className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-left flex items-start gap-3"
                >
                  <Calendar className="w-5 h-5 mt-1" />
                  <div>
                    <div className="font-medium text-sm">Create Event</div>
                    <div className="text-xs text-gray-500">Plan new campus events</div>
                  </div>
                </button>
                <button
                  onClick={viewReports}
                  className="p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition text-left flex items-start gap-3"
                >
                  <BarChart3 className="w-5 h-5 mt-1" />
                  <div>
                    <div className="font-medium text-sm">View Reports</div>
                    <div className="text-xs text-gray-500">Event & performance reports</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== User Management ========== */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">User Management</h3>
              <p className="text-gray-600">Add, update, or remove users</p>
            </div>
            <button
              onClick={() => { setEditingUser(null); setShowAddUser(true); }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Add User
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Department</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded capitalize">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.department}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-1 hover:bg-gray-100 rounded mr-2"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-1 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-sm text-gray-500">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========== Announcements ========== */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Announcements</h3>
              <p className="text-gray-600">Post and manage college announcements</p>
            </div>
            <button
              onClick={() => { setEditingAnnouncement(null); setShowAddAnnouncement(true); }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Megaphone className="w-5 h-5" />
              New Announcement
            </button>
          </div>

          <div className="grid gap-4">
            {announcements.length === 0 ? (
              <div className="text-sm text-gray-500">No announcements yet.</div>
            ) : (
              announcements.map((announcement) => (
                <div key={announcement.id} className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{announcement.title}</h4>
                      <p className="text-gray-600">{announcement.content}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      announcement.priority === 'important' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {announcement.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{announcement.date}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditAnnouncement(announcement)}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteAnnouncement(announcement.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========== Events ========== */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Events</h3>
              <p className="text-gray-600">Create, approve, and manage campus events</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={openCreateEvent}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Create Event
              </button>
              <button
                onClick={() => setShowReportsPanel((s) => !s)}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Reports
              </button>
            </div>
          </div>

          <div className="grid gap-4">
            {events.length === 0 ? (
              <div className="text-sm text-gray-500">No events scheduled.</div>
            ) : (
              events.map((ev) => (
                <div key={ev.id} className="bg-white rounded-xl p-6 border border-gray-200 flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{ev.title}</h4>
                    <p className="text-sm text-gray-600">{ev.date} • {ev.location}</p>
                    <p className="text-xs text-gray-500 mt-2">Status: <span className="capitalize">{ev.status}</span></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleGenerateReport(ev.id)}
                      className="px-3 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 text-sm"
                    >
                      Generate Report
                    </button>
                    <button
                      onClick={() => {
                        // Example quick toggle for status (approve/publish)
                        setEvents((prev) => prev.map((e) => e.id === ev.id ? { ...e, status: e.status === 'upcoming' ? 'ongoing' : 'upcoming' } : e));
                      }}
                      className="px-3 py-2 bg-green-50 text-green-700 rounded hover:bg-green-100 text-sm"
                    >
                      Toggle Status
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Reports panel */}
          {showReportsPanel && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 mt-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">Event Reports</h4>
                <div className="text-sm text-gray-600">{reports.length} reports</div>
              </div>
              {reports.length === 0 ? (
                <div className="text-sm text-gray-500">No reports yet.</div>
              ) : (
                <div className="space-y-3">
                  {reports.map((r) => (
                    <div key={r.id} className="p-3 bg-gray-50 rounded-lg flex items-start justify-between">
                      <div>
                        <h5 className="font-medium text-gray-900">{r.title}</h5>
                        <p className="text-sm text-gray-600 mt-1">{r.summary}</p>
                        <p className="text-xs text-gray-400 mt-1">{r.createdAt}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-2 bg-blue-600 text-white rounded text-sm">View</button>
                        <button className="px-3 py-2 bg-gray-50 text-gray-700 rounded text-sm">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ========== Analytics ========== */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Analytics & Reports</h3>
            <p className="text-gray-600">View college performance metrics</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Enrollment Trends</h4>
              <div className="flex items-end gap-2 h-40">
                {analytics.enrollmentTrend.map((val, idx) => {
                  const height = Math.min(160, Math.max(20, (val / 2000) * 160));
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-blue-200 rounded-t" style={{ height: `${height}px` }} />
                      <div className="text-xs text-gray-500 mt-2">{val}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Department Distribution</h4>
              <div className="space-y-3">
                {analytics.deptDistribution.map((d) => {
                  const pct = Math.round((d.count / 1600) * 100);
                  return (
                    <div key={d.dept}>
                      <div className="flex justify-between text-sm text-gray-700 mb-1">
                        <div>{d.dept}</div>
                        <div>{d.count}</div>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Attendance Overview</h4>
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-full border-4 border-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-xl font-bold">{analytics.attendanceAvg}%</div>
                    <div className="text-xs text-gray-500">Average</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <p>Overall attendance is good. Keep monitoring departments that fall below 75%.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Event Participation</h4>
              <div className="space-y-3">
                {analytics.eventParticipation.map((ep) => (
                  <div key={ep.title} className="flex items-center justify-between">
                    <div className="text-sm text-gray-700">{ep.title}</div>
                    <div className="text-sm text-gray-500">{ep.attendees} attendees</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== Settings ========== */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Settings</h3>
            <p className="text-gray-600">Admin preferences and college-wide configs</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 max-w-2xl">
            <form className="space-y-4">
              <div>
                <label className="text-sm text-gray-700 block mb-1">College Name</label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-lg" defaultValue="KPR Institute of Engineering and Technology" />
              </div>
              <div>
                <label className="text-sm text-gray-700 block mb-1">Default Academic Year</label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-lg" defaultValue="2025-2026" />
              </div>
              <div className="flex gap-3">
                <button type="button" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                <button type="button" className="px-4 py-2 bg-gray-50 rounded-lg">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========== Add / Edit User Modal ========== */}
      {showAddUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{editingUser ? 'Edit User' : 'Add New User'}</h3>
            <form onSubmit={editingUser ? handleUpdateUser : handleAddUser} className="space-y-4">
              <input name="name" defaultValue={editingUser?.name || ''} placeholder="Full Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <input name="email" defaultValue={editingUser?.email || ''} type="email" placeholder="Email" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <select name="role" defaultValue={editingUser?.role || 'student'} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="worker">Worker</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
              </select>
              <input name="department" defaultValue={editingUser?.department || ''} placeholder="Department" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <div className="flex gap-3">
                <button type="button" onClick={() => { setShowAddUser(false); setEditingUser(null); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">{editingUser ? 'Update' : 'Add User'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========== Add / Edit Announcement Modal ========== */}
      {showAddAnnouncement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{editingAnnouncement ? 'Edit Announcement' : 'New Announcement'}</h3>
            <form onSubmit={editingAnnouncement ? handleUpdateAnnouncement : handleAddAnnouncement} className="space-y-4">
              <input name="title" defaultValue={editingAnnouncement?.title || ''} placeholder="Title" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <textarea name="content" defaultValue={editingAnnouncement?.content || ''} placeholder="Content" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
              <select name="priority" defaultValue={editingAnnouncement?.priority || 'normal'} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option value="normal">Normal</option>
                <option value="important">Important</option>
                <option value="urgent">Urgent</option>
              </select>
              <div className="flex gap-3">
                <button type="button" onClick={() => { setShowAddAnnouncement(false); setEditingAnnouncement(null); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">Post</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========== Create Event Modal ========== */}
      {showCreateEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Create Event</h3>
            <form onSubmit={handleCreateEvent} className="space-y-4">
              <input name="title" placeholder="Event Title" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <input name="date" type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <input name="location" placeholder="Location" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <textarea name="description" placeholder="Short description (optional)" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowCreateEvent(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
