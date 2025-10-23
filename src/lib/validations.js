import * as yup from 'yup';

// User validation schemas
export const loginSchema = yup.object({
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const userSchema = yup.object({
  fullName: yup
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(50, 'Full name must be less than 50 characters')
    .required('Full name is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  role: yup
    .string()
    .oneOf(['admin', 'student', 'faculty', 'worker', 'staff_manager', 'worker_manager', 'event_manager'], 'Invalid role')
    .required('Role is required'),
});

// Student validation schemas
export const studentSchema = yup.object({
  studentId: yup
    .string()
    .min(3, 'Student ID must be at least 3 characters')
    .max(20, 'Student ID must be less than 20 characters')
    .required('Student ID is required'),
  year: yup
    .number()
    .min(1, 'Year must be at least 1')
    .max(10, 'Year must be less than 10')
    .required('Year is required'),
  semester: yup
    .number()
    .min(1, 'Semester must be at least 1')
    .max(12, 'Semester must be less than 12')
    .required('Semester is required'),
  department: yup
    .string()
    .min(2, 'Department must be at least 2 characters')
    .max(50, 'Department must be less than 50 characters')
    .required('Department is required'),
});

// Faculty validation schemas
export const facultySchema = yup.object({
  employeeId: yup
    .string()
    .min(3, 'Employee ID must be at least 3 characters')
    .max(20, 'Employee ID must be less than 20 characters')
    .required('Employee ID is required'),
  department: yup
    .string()
    .min(2, 'Department must be at least 2 characters')
    .max(50, 'Department must be less than 50 characters')
    .required('Department is required'),
  designation: yup
    .string()
    .min(2, 'Designation must be at least 2 characters')
    .max(50, 'Designation must be less than 50 characters')
    .required('Designation is required'),
});

// Worker validation schemas
export const workerSchema = yup.object({
  employeeId: yup
    .string()
    .min(3, 'Employee ID must be at least 3 characters')
    .max(20, 'Employee ID must be less than 20 characters')
    .required('Employee ID is required'),
  department: yup
    .string()
    .min(2, 'Department must be at least 2 characters')
    .max(50, 'Department must be less than 50 characters')
    .required('Department is required'),
  designation: yup
    .string()
    .min(2, 'Designation must be at least 2 characters')
    .max(50, 'Designation must be less than 50 characters')
    .required('Designation is required'),
  salary: yup
    .number()
    .min(0, 'Salary must be positive')
    .required('Salary is required'),
});

// Attendance validation schemas
export const attendanceSchema = yup.object({
  date: yup
    .date()
    .required('Date is required'),
  status: yup
    .string()
    .oneOf(['present', 'absent', 'late'], 'Invalid status')
    .required('Status is required'),
  course: yup
    .string()
    .min(2, 'Course name must be at least 2 characters')
    .max(50, 'Course name must be less than 50 characters')
    .optional(),
});

// Marks validation schemas
export const marksSchema = yup.object({
  course: yup
    .string()
    .min(2, 'Course name must be at least 2 characters')
    .max(50, 'Course name must be less than 50 characters')
    .required('Course is required'),
  examType: yup
    .string()
    .min(2, 'Exam type must be at least 2 characters')
    .max(30, 'Exam type must be less than 30 characters')
    .required('Exam type is required'),
  marksObtained: yup
    .number()
    .min(0, 'Marks cannot be negative')
    .required('Marks obtained is required'),
  totalMarks: yup
    .number()
    .min(1, 'Total marks must be at least 1')
    .required('Total marks is required'),
  date: yup
    .date()
    .required('Date is required'),
});

// Assignment validation schemas
export const assignmentSchema = yup.object({
  title: yup
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  course: yup
    .string()
    .min(2, 'Course name must be at least 2 characters')
    .max(50, 'Course name must be less than 50 characters')
    .required('Course is required'),
  dueDate: yup
    .date()
    .min(new Date(), 'Due date must be in the future')
    .required('Due date is required'),
  maxMarks: yup
    .number()
    .min(1, 'Maximum marks must be at least 1')
    .required('Maximum marks is required'),
  description: yup
    .string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
});

// Fee validation schemas
export const feeSchema = yup.object({
  academicYear: yup
    .string()
    .matches(/^\d{4}-\d{4}$/, 'Academic year must be in format YYYY-YYYY')
    .required('Academic year is required'),
  semester: yup
    .number()
    .min(1, 'Semester must be at least 1')
    .max(12, 'Semester must be less than 12')
    .required('Semester is required'),
  amount: yup
    .number()
    .min(0, 'Amount must be positive')
    .required('Amount is required'),
  dueDate: yup
    .date()
    .required('Due date is required'),
});

// Announcement validation schemas
export const announcementSchema = yup.object({
  title: yup
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  content: yup
    .string()
    .min(10, 'Content must be at least 10 characters')
    .max(1000, 'Content must be less than 1000 characters')
    .required('Content is required'),
  priority: yup
    .string()
    .oneOf(['normal', 'important', 'urgent'], 'Invalid priority')
    .required('Priority is required'),
});

// Notification validation schemas
export const notificationSchema = yup.object({
  title: yup
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  message: yup
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(500, 'Message must be less than 500 characters')
    .required('Message is required'),
  type: yup
    .string()
    .oneOf(['announcement', 'event', 'approval', 'reminder'], 'Invalid type')
    .required('Type is required'),
});
