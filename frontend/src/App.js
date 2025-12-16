import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Dashboard from './pages/Dashboard/Dashboard';
import JobList from './pages/Jobs/JobList';
import JobDetail from './pages/Jobs/JobDetail';
import JobForm from './pages/Jobs/JobForm';
import ApplicationList from './pages/Applications/ApplicationList';
import ApplicationDetail from './pages/Applications/ApplicationDetail';
import CompanyList from './pages/Companies/CompanyList';
import CompanyDetail from './pages/Companies/CompanyDetail';
import CompanyForm from './pages/Companies/CompanyForm';
import InterviewList from './pages/Interviews/InterviewList';
import InterviewDetail from './pages/Interviews/InterviewDetail';
import InterviewForm from './pages/Interviews/InterviewForm';
import PlacementList from './pages/Placements/PlacementList';
import PlacementDetail from './pages/Placements/PlacementDetail';
import PlacementForm from './pages/Placements/PlacementForm';
import UserList from './pages/Users/UserList';
import UserProfile from './pages/Users/UserProfile';
import UserForm from './pages/Users/UserForm';
import AdminDashboard from './pages/Admin/AdminDashboard';
import DocumentList from './pages/Documents/DocumentList';
import InvoiceList from './pages/Invoices/InvoiceList';
import InvoiceDetail from './pages/Invoices/InvoiceDetail';
import InvoiceForm from './pages/Invoices/InvoiceForm';
import PaymentList from './pages/Payments/PaymentList';
import PaymentForm from './pages/Payments/PaymentForm';
import NotificationList from './pages/Notifications/NotificationList';
import SkillList from './pages/Skills/SkillList';
import TimesheetList from './pages/Timesheets/TimesheetList';
import TimesheetForm from './pages/Timesheets/TimesheetForm';
import UserSkillList from './pages/UserSkills/UserSkillList';
import NotFound from './pages/NotFound';
import Loading from './components/Common/Loading';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Loading />;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  
                  {/* Jobs Routes */}
                  <Route path="/jobs" element={<JobList />} />
                  <Route path="/jobs/:id" element={<JobDetail />} />
                  <Route path="/jobs/new" element={<JobForm />} />
                  <Route path="/jobs/edit/:id" element={<JobForm />} />
                  
                  {/* Applications Routes */}
                  <Route path="/applications" element={<ApplicationList />} />
                  <Route path="/applications/:id" element={<ApplicationDetail />} />
                  
                  {/* Companies Routes */}
                  <Route path="/companies" element={<CompanyList />} />
                  <Route path="/companies/:id" element={<CompanyDetail />} />
                  <Route path="/companies/new" element={<CompanyForm />} />
                  <Route path="/companies/edit/:id" element={<CompanyForm />} />
                  
                  {/* Interviews Routes */}
                  <Route path="/interviews" element={<InterviewList />} />
                  <Route path="/interviews/:id" element={<InterviewDetail />} />
                  <Route path="/interviews/new" element={<InterviewForm />} />
                  <Route path="/interviews/edit/:id" element={<InterviewForm />} />
                  
                  {/* Placements Routes */}
                  <Route path="/placements" element={<PlacementList />} />
                  <Route path="/placements/:id" element={<PlacementDetail />} />
                  <Route path="/placements/new" element={<PlacementForm />} />
                  <Route path="/placements/edit/:id" element={<PlacementForm />} />
                  
                  {/* Users Routes */}
                  <Route path="/users" element={<UserList />} />
                  <Route path="/users/new" element={<UserForm />} />
                  <Route path="/users/edit/:id" element={<UserForm />} />
                  <Route path="/profile/:id" element={<UserProfile />} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin" element={<AdminDashboard />} />
                  
                  {/* Documents Routes */}
                  <Route path="/documents" element={<DocumentList />} />
                  
                  {/* Invoices Routes */}
                  <Route path="/invoices" element={<InvoiceList />} />
                  <Route path="/invoices/:id" element={<InvoiceDetail />} />
                  <Route path="/invoices/new" element={<InvoiceForm />} />
                  <Route path="/invoices/edit/:id" element={<InvoiceForm />} />
                  
                  {/* Payments Routes */}
                  <Route path="/payments" element={<PaymentList />} />
                  <Route path="/payments/new" element={<PaymentForm />} />
                  <Route path="/payments/edit/:id" element={<PaymentForm />} />
                  
                  {/* Notifications Routes */}
                  <Route path="/notifications" element={<NotificationList />} />
                  
                  {/* Skills Routes */}
                  <Route path="/skills" element={<SkillList />} />
                  
                  {/* Timesheets Routes */}
                  <Route path="/timesheets" element={<TimesheetList />} />
                  <Route path="/timesheets/new" element={<TimesheetForm />} />
                  <Route path="/timesheets/edit/:id" element={<TimesheetForm />} />
                  
                  {/* User Skills Routes */}
                  <Route path="/user-skills" element={<UserSkillList />} />
                  
                  {/* 404 Route */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            </PrivateRoute>
          }
        />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;