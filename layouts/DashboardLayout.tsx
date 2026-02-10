import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Icon } from '../components/Icon';
import { User, UserRole } from '../types';
import { useNavigate } from 'react-router-dom';

interface DashboardLayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  title: string;
  subtitle?: string;
  breadcrumbs?: string[];
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  user, 
  onLogout,
  title,
  subtitle,
  breadcrumbs
}) => {
  const navigate = useNavigate();
  const [isCompanyMenuOpen, setIsCompanyMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Mock companies for the switcher
  const [companies, setCompanies] = useState([
    { id: '1', name: user.companyName || 'Minha Empresa', plan: 'Enterprise' },
    { id: '2', name: 'Holdings Ltda', plan: 'Professional' },
    { id: '3', name: 'Venture Capital', plan: 'Starter' },
  ]);
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCompanyMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const handleSwitchCompany = (company: typeof selectedCompany) => {
    setSelectedCompany(company);
    setIsCompanyMenuOpen(false);
    // Here you would typically trigger a context update or API call to switch context
  };

  return (
    <div className="flex h-screen w-full bg-background-light">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-3 shadow-sm z-10">
          <div className="flex items-center gap-4">
             {breadcrumbs && (
               <div className="flex items-center text-sm text-gray-500">
                 {breadcrumbs.map((crumb, index) => (
                   <React.Fragment key={index}>
                     <span>{crumb}</span>
                     {index < breadcrumbs.length - 1 && <Icon name="chevron_right" size={16} className="mx-1" />}
                   </React.Fragment>
                 ))}
               </div>
             )}
          </div>
          
          <div className="flex items-center gap-6">
            
            {/* Company Switcher */}
            <div className="relative hidden sm:block" ref={dropdownRef}>
              <button 
                onClick={() => setIsCompanyMenuOpen(!isCompanyMenuOpen)}
                className={`flex items-center gap-3 rounded-lg border bg-white py-1.5 px-3 transition-colors ${isCompanyMenuOpen ? 'border-primary ring-2 ring-primary/10 bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                  <Icon name="apartment" size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900 leading-none">{selectedCompany.name}</p>
                  <p className="text-xs text-gray-500 leading-none mt-1">{selectedCompany.plan} Plan</p>
                </div>
                <Icon 
                  name="expand_more" 
                  size={18} 
                  className={`text-gray-400 transition-transform duration-200 ${isCompanyMenuOpen ? 'rotate-180' : ''}`} 
                />
              </button>

              {/* Dropdown Menu */}
              {isCompanyMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-gray-100 bg-white shadow-lg p-1 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Trocar Empresa</div>
                  {companies.map(company => (
                    <button
                      key={company.id}
                      onClick={() => handleSwitchCompany(company)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${selectedCompany.id === company.id ? 'bg-blue-50 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className={`flex h-8 w-8 items-center justify-center rounded-md ${selectedCompany.id === company.id ? 'bg-white text-primary' : 'bg-gray-100 text-gray-500'}`}>
                         <Icon name="apartment" size={18} />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-medium leading-none">{company.name}</p>
                        <p className={`text-[10px] mt-0.5 leading-none ${selectedCompany.id === company.id ? 'text-blue-400' : 'text-gray-400'}`}>{company.plan}</p>
                      </div>
                      {selectedCompany.id === company.id && <Icon name="check" size={18} />}
                    </button>
                  ))}
                  <div className="mt-1 border-t border-gray-100 pt-1">
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 transition-colors">
                      <Icon name="add" size={18} />
                      Nova Empresa
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 w-px bg-gray-200"></div>

            <button 
               onClick={() => navigate(user.role === UserRole.SUPER_ADMIN ? '/superadmin/account' : '/dashboard/account')}
               className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-gray-50"
            >
              <div className="flex flex-col items-end mr-1 hidden sm:flex">
                <p className="text-sm font-medium text-gray-900 leading-tight">{user.name}</p>
                <p className="text-xs text-gray-500 leading-tight">{user.email}</p>
              </div>
              <div className="h-9 w-9 overflow-hidden rounded-full bg-primary border border-primary/20 flex items-center justify-center text-white font-bold">
                 {user.avatar ? (
                   <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                 ) : (
                   user.name.charAt(0)
                 )}
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
           <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
              {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
           </div>
           {children}
        </main>
      </div>
    </div>
  );
};