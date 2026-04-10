import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams, useMatch } from 'react-router-dom';
import { Icon } from './Icon';
import { User, UserRole } from '../types';

interface SidebarProps {
  user: User;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const role = user.role;
  
  // Check if we are in a nested company route (for Super Admin)
  const companyMatch = useMatch('/superadmin/companies/:companyId/*');
  const isManagingCompany = !!companyMatch;
  const currentCompanyId = companyMatch?.params.companyId;

  // State to track open sub-menus
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  // Initialize menus based on current path
  useEffect(() => {
    const newOpenMenus: Record<string, boolean> = {};
    if (location.pathname.includes('/dashboard/company')) newOpenMenus['company'] = true;
    if (location.pathname.includes('/dashboard/crm')) newOpenMenus['crm'] = true;
    // For super admin managing a company, auto-expand if we had a collapsible (optional)
    setOpenMenus(newOpenMenus);
  }, [location.pathname]);

  const toggleMenu = (key: string) => {
    setOpenMenus(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isActive = (path: string) => location.pathname === path;
  const isSectionActive = (path: string) => location.pathname.startsWith(path);

  const NavItem = ({ path, icon, label, hasSub = false, activeCheck = false }: { path: string; icon: string; label: string; hasSub?: boolean; activeCheck?: boolean }) => (
    <button 
      onClick={() => navigate(path)}
      className={`
        flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors
        ${(activeCheck ? isActive(path) : isSectionActive(path))
          ? 'bg-blue-50 text-primary border-l-4 border-primary' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
      `}
    >
      <div className="flex items-center gap-3">
        <Icon name={icon} size={20} filled={activeCheck ? isActive(path) : isSectionActive(path)} />
        {label}
      </div>
      {hasSub && <Icon name="chevron_right" size={18} className="text-gray-400" />}
    </button>
  );

  return (
    <aside className="flex w-72 flex-col bg-sidebar border-r border-sidebar-border h-full transition-all duration-300 ease-in-out">
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-gray-100 shrink-0">
        <div className="flex items-center justify-center rounded-lg bg-primary/10 p-1.5">
          <Icon name="hourglass_top" className="text-primary" size={24} />
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-bold tracking-wide text-gray-900 uppercase">DREAMS TIMER</h1>
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
            {role === UserRole.SUPER_ADMIN ? 'Painel Admin' : 'B2B Platform'}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1 custom-scrollbar">
        
        {role === UserRole.SUPER_ADMIN ? (
          <>
            <NavItem path="/superadmin/dashboard" icon="dashboard" label="Dashboard" activeCheck={true} />
            <NavItem path="/superadmin/companies" icon="business" label="Empresas" activeCheck={!isManagingCompany} />
            <NavItem path="/superadmin/modules" icon="extension" label="Módulos Globais" />
            <NavItem path="/superadmin/financial" icon="payments" label="Financeiro" />
            
            {/* Contextual Menu: When managing a specific company */}
            {isManagingCompany && currentCompanyId && (
              <div className="mt-4 pt-4 border-t border-gray-100 animate-in fade-in slide-in-from-left-2 duration-300">
                <p className="px-4 text-xs font-semibold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                  <Icon name="subdirectory_arrow_right" size={14} />
                  Gestão da Empresa
                </p>
                <div className="flex flex-col gap-1 pl-2">
                  <NavItem path={`/superadmin/companies/${currentCompanyId}/details`} icon="info" label="Dados da Empresa" activeCheck={true} />
                  <NavItem path={`/superadmin/companies/${currentCompanyId}/users`} icon="group" label="Usuários" activeCheck={true} />
                  <NavItem path={`/superadmin/companies/${currentCompanyId}/modules`} icon="view_module" label="Módulos" activeCheck={true} />
                  <NavItem path={`/superadmin/companies/${currentCompanyId}/payments`} icon="receipt_long" label="Faturas" activeCheck={true} />
                </div>
                <button 
                  onClick={() => navigate('/superadmin/companies')}
                  className="mt-4 mx-4 text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1"
                >
                  <Icon name="arrow_back" size={12} /> Voltar para lista
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="px-4 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 mt-2">Módulos</p>
            
            {/* CRM Dropdown */}
            <div className="group relative">
              <button 
                onClick={() => toggleMenu('crm')}
                className={`
                  flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors
                  ${isSectionActive('/dashboard/crm')
                    ? 'bg-blue-50 text-primary' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon name="group" size={20} filled={isSectionActive('/dashboard/crm')} />
                  CRM
                </div>
                <Icon 
                  name="expand_more" 
                  size={18} 
                  className={`text-gray-400 transition-transform duration-200 ${openMenus['crm'] ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {openMenus['crm'] && (
                <div className="mt-1 flex flex-col gap-1 pl-11 pr-2">
                  <button 
                    onClick={() => navigate('/dashboard/crm')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full flex items-center gap-2
                      ${isActive('/dashboard/crm') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                    <Icon name="view_kanban" size={18} />
                    Kanban
                  </button>
                  <button 
                    onClick={() => navigate('/dashboard/crm/list')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full flex items-center gap-2
                      ${isActive('/dashboard/crm/list') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                     <Icon name="table_rows" size={18} />
                    Lista
                  </button>
                </div>
              )}
            </div>
            
            <div className="my-4 border-t border-gray-100"></div>
            
            <p className="px-4 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Sistema</p>
            
            {/* Minha Empresa Dropdown */}
            <div className="group relative">
              <button 
                onClick={() => toggleMenu('company')}
                className={`
                  flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors
                  ${isSectionActive('/dashboard/company')
                    ? 'bg-blue-50 text-primary' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon name="business" size={20} filled={isSectionActive('/dashboard/company')} />
                  Minha Empresa
                </div>
                <Icon 
                  name="expand_more" 
                  size={18} 
                  className={`text-gray-400 transition-transform duration-200 ${openMenus['company'] ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {openMenus['company'] && (
                <div className="mt-1 flex flex-col gap-1 pl-11 pr-2">
                  <button 
                    onClick={() => navigate('/dashboard/company/details')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full
                      ${isActive('/dashboard/company/details') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                    Dados
                  </button>
                  <button 
                    onClick={() => navigate('/dashboard/company/users')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full
                      ${isActive('/dashboard/company/users') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                    Usuários
                  </button>
                  <button 
                    onClick={() => navigate('/dashboard/company/modules')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full
                      ${isActive('/dashboard/company/modules') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                    Módulos
                  </button>
                  <button 
                    onClick={() => navigate('/dashboard/company/payments')}
                    className={`
                      rounded-md py-2 px-3 text-sm text-left transition-colors w-full
                      ${isActive('/dashboard/company/payments') 
                        ? 'bg-blue-50 text-primary font-medium' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                    `}
                  >
                    Pagamentos
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </nav>

      {/* Footer / User Profile */}
      <div className="border-t border-gray-100 p-4 shrink-0 bg-white">
        {role !== UserRole.SUPER_ADMIN && (
          <button 
            onClick={() => navigate('/dashboard/account')}
            className="flex w-full items-center gap-3 rounded-lg p-2 mb-2 transition-colors hover:bg-gray-50 border border-transparent hover:border-gray-100 group"
          >
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-primary border border-primary/20 flex items-center justify-center text-white font-bold group-hover:ring-2 group-hover:ring-primary/20 transition-all">
                {user.avatar ? (
                  <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  user.name.charAt(0)
                )}
              </div>
              <div className="flex flex-col items-start min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate w-full text-left">{user.name}</p>
                <p className="text-xs text-gray-500 truncate w-full text-left">{user.email}</p>
              </div>
          </button>
        )}

        <button 
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg p-2 transition-colors hover:bg-red-50 text-gray-600 hover:text-red-600"
        >
          <div className="flex items-center justify-center w-9 h-9">
             <Icon name="logout" size={20} />
          </div>
          <span className="text-sm font-medium">Sair do Sistema</span>
        </button>
      </div>
    </aside>
  );
};