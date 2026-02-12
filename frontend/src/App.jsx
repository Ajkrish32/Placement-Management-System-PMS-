import React from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Hero from './components/Hero';
import PrivateRoute from './components/PrivateRoute';

import StudentDashboard from './pages/dashboards/StudentDashboard';
import StaffDashboard from './pages/dashboards/StaffDashboard';
import HodDashboard from './pages/dashboards/HodDashboard';
import PrincipalDashboard from './pages/dashboards/PrincipalDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

function App() {
  return (
    <div className="App min-h-screen bg-gray-100">
      {/* ✅ Toasts rendered at root level */}
      <ToastContainer position="top-center" autoClose={3000} />

      <Switch>
        <Route exact path="/" component={Hero} />

        <PrivateRoute path="/student/dashboard" component={StudentDashboard} requiredRole="Student" />
        <PrivateRoute path="/staff/dashboard" component={StaffDashboard} requiredRole="Staff" />
        <PrivateRoute path="/hod/dashboard" component={HodDashboard} requiredRole="HOD" />
        <PrivateRoute path="/principal/dashboard" component={PrincipalDashboard} requiredRole="Principal" />
        <PrivateRoute path="/admin/dashboard" component={AdminDashboard} requiredRole="Admin" />

        <Redirect to="/" />
      </Switch>
    </div>
  );
}

export default App;
