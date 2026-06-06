import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';
import AuthLayout from './components/layout/AuthLayout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Verification from './pages/Verification';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import ContentCreation from './pages/ContentCreation';
import Earnings from './pages/Earnings';
import StudyGroups from './pages/StudyGroups';
import GroupDetail from './pages/GroupDetail';
import Premium from './pages/Premium';
import Profile from './pages/Profile';
import ProjectMarketplace from './pages/ProjectMarketplace';
import ProjectDetail from './pages/ProjectDetail';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Settings from './pages/Settings';

// Mock Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verification" element={<Verification />} />
      </Route>

      {/* Protected Dashboard Routes */}
      <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="learn" element={<Learn />} />
        <Route path="create" element={<ContentCreation />} />
        <Route path="earnings" element={<Earnings />} />
        <Route path="groups" element={<StudyGroups />} />
        <Route path="groups/:id" element={<GroupDetail />} />
        <Route path="premium" element={<Premium />} />
        <Route path="profile" element={<Profile />} />
        <Route path="projects" element={<ProjectMarketplace />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="recruiters" element={<RecruiterDashboard />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
