// Mock data for demonstration
export const initialStudents = [
  {
    id: 1,
    studentId: 'STU001',
    name: 'John Doe',
    email: 'john.doe@student.com',
    phone: '+1234567890',
    address: '123 Main St, City, State',
    role: 'student',
    password: 'password123'
  },
  {
    id: 2,
    studentId: 'STU002',
    name: 'Jane Smith',
    email: 'jane.smith@student.com',
    phone: '+1234567891',
    address: '456 Oak Ave, City, State',
    role: 'student',
    password: 'password123'
  },
  {
    id: 3,
    studentId: 'ADM001',
    name: 'Admin User',
    email: 'admin@school.com',
    phone: '+1234567892',
    address: '789 Admin Blvd, City, State',
    role: 'admin',
    password: 'admin123'
  }
];

// Simulate localStorage for student data
export const getStudents = () => {
  const stored = localStorage.getItem('students');
  return stored ? JSON.parse(stored) : initialStudents;
};

export const saveStudents = (students) => {
  localStorage.setItem('students', JSON.stringify(students));
};