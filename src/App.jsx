// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import Navbar from './components/Navbar';
// import LoginPage from './pages/LoginPage';
// import Dashboard from './pages/Dashboard';
// import { getStudents, initialStudents } from './data/mockData';

// // Initialize mock data if not exists
// if (!localStorage.getItem('students')) {
//   localStorage.setItem('students', JSON.stringify(initialStudents));
// }

// const ProtectedRoute = ({ children }) => {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return user ? children : <Navigate to="/login" />;
// };

// const PublicRoute = ({ children }) => {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return !user ? children : <Navigate to="/dashboard" />;
// };

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
//           <Navbar />
//           <Routes>
//             <Route 
//               path="/login" 
//               element={
//                 <PublicRoute>
//                   <LoginPage />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/dashboard" 
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route path="/" element={<Navigate to="/dashboard" />} />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
import React from 'react'
import './index.css' // Make sure index.css is imported

function App() {
  return (
    <div>
      {/* Regular CSS test */}
      <div className="tailwind-test" style={{padding: '10px', textAlign: 'center'}}>
        If only this text is red (not the background), then regular CSS works but Tailwind doesn't
      </div>
      
      {/* Tailwind test */}
      <div className="min-h-screen bg-red-500 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-8">
            🔴 TAILWIND TEST 🔴
          </h1>
          <div className="bg-red-700 p-8 rounded-lg shadow-2xl">
            <p className="text-2xl text-white font-semibold mb-4">
              If this entire screen is RED, Tailwind is WORKING!
            </p>
            <div className="space-y-4">
              <button className="bg-white text-red-600 font-bold py-4 px-8 rounded-lg text-xl hover:bg-gray-200 transition duration-200">
                White Button on Red
              </button>
              <div className="bg-yellow-400 p-4 rounded border-4 border-yellow-600">
                <p className="text-black font-bold text-lg">
                  This should be yellow with black text
                </p>
              </div>
              <div className="bg-green-500 p-3 rounded">
                <p className="text-white font-bold">
                  This should be green with white text
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App