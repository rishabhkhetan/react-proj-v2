import React from 'react';
import StudentTable from '../components/StudentTable';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentTable user={user} />
    </div>
  );
};

export default Dashboard;