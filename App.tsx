import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { DashboardLayout } from './layouts/DashboardLayout';
import { CRM } from './pages/modules/CRM';
import { CompaniesList } from './pages/superadmin/CompaniesList';
import { SuperAdminDashboard } from './pages/superadmin/SuperAdminDashboard';
import { GlobalModules } from './pages/superadmin/GlobalModules';
import { Financial } from './pages/superadmin/Financial';
import { CompanyDetails } from './pages/company/CompanyDetails';
import { CompanyUsers } from './pages/company/CompanyUsers';
import { CompanyModules } from './pages/company/CompanyModules';
import { CompanyPayments } from './pages/company/CompanyPayments';
import { MyAccount } from './pages/account/MyAccount';
import { User, UserRole } from './types';

// Mock Component for placeholders
const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-96 text-gray-400">
    <span className="material-symbols-outlined text-6xl mb-4 opacity-20">construction</span>
    <h3 className="text-xl font-medium">{title}</h3>
    <p>Módulo em desenvolvimento.</p>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (email: string) => {
    // Simulated Logic
    if (email === 'admin@master.com') {
      setUser({
        id: '1',
        name: 'Admin Master',
        email: email,
        role: UserRole.SUPER_ADMIN,
        avatar: '',
      });
    } else {
      setUser({
        id: '2',
        name: 'Alex Morgan',
        email: email,
        role: UserRole.USER,
        companyName: 'Acme Corp',
        avatar: 'https://i.pravatar.cc/150?u=alex',
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={user.role === UserRole.SUPER_ADMIN ? "/superadmin/dashboard" : "/dashboard/crm"} />} />
        <Route path="/register" element={<Register />} />
        
        {/* User Routes */}
        <Route path="/dashboard/*" element={
          user && user.role === UserRole.USER ? (
            <DashboardLayout 
              user={user} 
              onLogout={handleLogout}
              title="" // Title is handled by individual pages
              subtitle=""
            >
              <Routes>
                <Route path="crm" element={<CRM />} />
                <Route path="crm/list" element={<CRM />} />
                
                {/* Company Sub Routes */}
                <Route path="company" element={<Navigate to="details" />} />
                <Route path="company/details" element={<CompanyDetails />} />
                <Route path="company/users" element={<CompanyUsers />} />
                <Route path="company/modules" element={<CompanyModules />} />
                <Route path="company/payments" element={<CompanyPayments />} />
                
                <Route path="account" element={<MyAccount user={user} />} />
                <Route path="settings" element={<Placeholder title="Configurações" />} />
                <Route path="*" element={<Navigate to="crm" />} />
              </Routes>
            </DashboardLayout>
          ) : (
            <Navigate to="/login" />
          )
        } />

        {/* Super Admin Routes */}
        <Route path="/superadmin/*" element={
          user && user.role === UserRole.SUPER_ADMIN ? (
            <DashboardLayout 
              user={user} 
              onLogout={handleLogout}
              title="" // Layout handles specific titles or leaves it empty for pages to handle
              subtitle=""
              breadcrumbs={[]}
            >
              <Routes>
                <Route path="dashboard" element={<SuperAdminDashboard />} />
                <Route path="companies" element={<CompaniesList />} />
                
                {/* Admin managing specific company - Reusing existing components */}
                <Route path="companies/:companyId/details" element={<CompanyDetails />} />
                <Route path="companies/:companyId/users" element={<CompanyUsers />} />
                <Route path="companies/:companyId/modules" element={<CompanyModules />} />
                <Route path="companies/:companyId/payments" element={<CompanyPayments />} />
                
                <Route path="modules" element={<GlobalModules />} />
                <Route path="financial" element={<Financial />} />
                <Route path="settings" element={<Placeholder title="Configurações do Sistema" />} />
                <Route path="*" element={<Navigate to="dashboard" />} />
              </Routes>
            </DashboardLayout>
          ) : (
            <Navigate to="/login" />
          )
        } />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;