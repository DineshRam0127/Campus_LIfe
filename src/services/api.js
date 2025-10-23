import { supabase } from '../lib/supabase';

export class ApiService {
  // User management
  static async createUser(userData) {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getUser(id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async updateUser(id, updates) {
    const { data, error } = await supabase
      .from('users')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async deleteUser(id) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Student management
  static async createStudent(studentData) {
    const { data, error } = await supabase
      .from('students')
      .insert(studentData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getStudent(userId) {
    const { data, error } = await supabase
      .from('students')
      .select(`
        *,
        user:users(*)
      `)
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getStudents() {
    const { data, error } = await supabase
      .from('students')
      .select(`
        *,
        user:users(*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  // Faculty management
  static async createFaculty(facultyData) {
    const { data, error } = await supabase
      .from('faculty')
      .insert(facultyData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getFaculty(userId) {
    const { data, error } = await supabase
      .from('faculty')
      .select(`
        *,
        user:users(*)
      `)
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getFacultyMembers() {
    const { data, error } = await supabase
      .from('faculty')
      .select(`
        *,
        user:users(*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  // Attendance management
  static async markAttendance(attendanceData) {
    const { data, error } = await supabase
      .from('attendance')
      .insert(attendanceData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getAttendance(userId, startDate, endDate) {
    let query = supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (startDate) {
      query = query.gte('date', startDate);
    }
    if (endDate) {
      query = query.lte('date', endDate);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  // Marks management
  static async addMarks(marksData) {
    const { data, error } = await supabase
      .from('marks')
      .insert(marksData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getMarks(studentId) {
    const { data, error } = await supabase
      .from('marks')
      .select('*')
      .eq('student_id', studentId)
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  // Assignment management
  static async createAssignment(assignmentData) {
    const { data, error } = await supabase
      .from('assignments')
      .insert(assignmentData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getAssignments(facultyId) {
    let query = supabase
      .from('assignments')
      .select('*')
      .order('due_date', { ascending: true });

    if (facultyId) {
      query = query.eq('faculty_id', facultyId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  static async getStudentAssignments(studentId) {
    const { data, error } = await supabase
      .from('assignments')
      .select(`
        *,
        submissions:assignment_submissions!inner(student_id, submitted, marks, feedback)
      `)
      .eq('submissions.student_id', studentId);
    
    if (error) throw error;
    return data;
  }

  static async submitAssignment(submissionData) {
    const { data, error } = await supabase
      .from('assignment_submissions')
      .upsert({
        ...submissionData,
        submitted: true,
        submitted_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Fee management
  static async createFee(feeData) {
    const { data, error } = await supabase
      .from('fees')
      .insert(feeData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getStudentFees(studentId) {
    const { data, error } = await supabase
      .from('fees')
      .select('*')
      .eq('student_id', studentId)
      .order('due_date', { ascending: true });
    
    if (error) throw error;
    return data;
  }

  static async updateFeeStatus(feeId, status) {
    const { data, error } = await supabase
      .from('fees')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', feeId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Announcement management
  static async createAnnouncement(announcementData) {
    const { data, error } = await supabase
      .from('announcements')
      .insert(announcementData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getAnnouncements() {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        creator:users!created_by(full_name, role)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async updateAnnouncement(id, updates) {
    const { data, error } = await supabase
      .from('announcements')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async deleteAnnouncement(id) {
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Notification management
  static async createNotification(notificationData) {
    const { data, error } = await supabase
      .from('notifications')
      .insert(notificationData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getUserNotifications(userId) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async markNotificationAsRead(notificationId) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async markAllNotificationsAsRead(userId) {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', userId);
    
    if (error) throw error;
  }

  // Analytics
  static async getAnalytics() {
    const [
      usersResult,
      studentsResult,
      facultyResult,
      attendanceResult
    ] = await Promise.all([
      supabase.from('users').select('role').neq('role', 'admin'),
      supabase.from('students').select('department'),
      supabase.from('faculty').select('department'),
      supabase.from('attendance').select('status, date')
    ]);

    if (usersResult.error) throw usersResult.error;
    if (studentsResult.error) throw studentsResult.error;
    if (facultyResult.error) throw facultyResult.error;
    if (attendanceResult.error) throw attendanceResult.error;

    return {
      totalUsers: usersResult.data.length,
      totalStudents: studentsResult.data.length,
      totalFaculty: facultyResult.data.length,
      departmentDistribution: this.calculateDepartmentDistribution(studentsResult.data),
      attendanceStats: this.calculateAttendanceStats(attendanceResult.data)
    };
  }

  static calculateDepartmentDistribution(students) {
    const distribution = {};
    students.forEach(student => {
      distribution[student.department] = (distribution[student.department] || 0) + 1;
    });
    return distribution;
  }

  static calculateAttendanceStats(attendance) {
    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'present').length;
    const absent = attendance.filter(a => a.status === 'absent').length;
    const late = attendance.filter(a => a.status === 'late').length;

    return {
      total,
      present,
      absent,
      late,
      attendanceRate: total > 0 ? (present / total) * 100 : 0
    };
  }
}
