import { Routes, Route, Link } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute.jsx';
import AdminDashboard from '../pages/AdminDashboard.jsx';
import { Companies } from '../pages/Companies.jsx';
import { CompanyProfile } from '../pages/CompanyProfile.jsx';
import { CompanySettings } from '../pages/CompanySettings.jsx';
import { EditJob } from '../pages/EditJob.jsx';
import { EmployerDashboard } from '../pages/EmployerDashboard.jsx';
import { JobDetail } from '../pages/JobDetail.jsx';
import { Jobs } from '../pages/Jobs.jsx';
import Landing from '../pages/Landing.jsx';
import { Login } from '../pages/Login.jsx';
import { Notifications } from '../pages/Notifications.jsx';
import { PostJob } from '../pages/PostJob.jsx';
import { Profile } from '../pages/Profile.jsx';
import { Register } from '../pages/Register.jsx';
import { SavedJobs } from '../pages/SavedJobs.jsx';
import { SeekerDashboard } from '../pages/SeekerDashboard.jsx';
import { Settings } from '../pages/Settings.jsx';
import { StaticPage } from '../pages/StaticPage.jsx';

const P = ({ role, children }) => <ProtectedRoute role={role}>{children}</ProtectedRoute>;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetail />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/companies/:id" element={<CompanyProfile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<StaticPage k="about" />} />
      <Route path="/contact" element={<StaticPage k="contact" />} />
      <Route path="/privacy" element={<StaticPage k="privacy" />} />
      <Route path="/terms" element={<StaticPage k="terms" />} />
      <Route
        path="/applications"
        element={
          <P role="seeker">
            <SeekerDashboard />
          </P>
        }
      />
      <Route
        path="/saved"
        element={
          <P role="seeker">
            <SavedJobs />
          </P>
        }
      />
      <Route
        path="/profile"
        element={
          <P role="seeker">
            <Profile />
          </P>
        }
      />
      <Route
        path="/notifications"
        element={
          <P>
            <Notifications />
          </P>
        }
      />
      <Route
        path="/settings"
        element={
          <P>
            <Settings />
          </P>
        }
      />
      <Route
        path="/employer"
        element={
          <P role="employer">
            <EmployerDashboard />
          </P>
        }
      />
      <Route
        path="/employer/new"
        element={
          <P role="employer">
            <PostJob />
          </P>
        }
      />
      <Route
        path="/employer/company"
        element={
          <P role="employer">
            <CompanySettings />
          </P>
        }
      />
      <Route
        path="/employer/jobs/:id/edit"
        element={
          <P role="employer">
            <EditJob />
          </P>
        }
      />
      <Route
        path="/admin"
        element={
          <P role="admin">
            <AdminDashboard />
          </P>
        }
      />
      <Route
        path="*"
        element={
          <p className="empty">
            Page not found. <Link to="/">Go home</Link>
          </p>
        }
      />
    </Routes>
  );
}
