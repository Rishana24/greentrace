import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import ActivityList from './components/activity/ActivityList';
import FactorList from './components/factor/FactorList';
import ReportList from './components/report/ReportList';
import ReportDetail from './components/report/ReportDetail';
import OrganizationProfile from './components/organization/OrganizationProfile';
import ChangePassword from './components/auth/ChangePassword';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <div className="page-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/activities"
              element={
                <ProtectedRoute>
                  <ActivityList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/factors"
              element={
                <ProtectedRoute allowedRoles={['ROLE_SYSTEM_GOVERNOR','ROLE_ENVIRONMENTAL_AUDITOR',
                'ROLE_ORG_USER'  ]}>
                  <FactorList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <ReportList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reports/:id"
              element={
                <ProtectedRoute>
                  <ReportDetail />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <OrganizationProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/change-password"
              element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;