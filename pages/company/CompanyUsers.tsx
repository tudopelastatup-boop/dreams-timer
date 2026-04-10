import React, { useState, useMemo } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Badge } from '../../components/Badge';
import { Input } from '../../components/Input';

// --- Types ---
interface CompanyUser {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Colaborador';
  status: 'Ativo' | 'Pendente' | 'Inativo';
  avatar?: string;
  job: string;
}

// --- Mock Initial Data ---
const initialUsers: CompanyUser[] = [
  { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=sarah', job: 'Desenvolvedora Backend' },
  { id: 2, name: 'Michael Chen', email: 'michael.c@acmecorp.com', role: 'Admin', status: 'Ativo', avatar: 'https://i.pravatar.cc/150?u=michael', job: 'Gerente de Produto' },
  { id: 3, name: 'Jessica Wong', email: 'jessica.w@acmecorp.com', role: 'Colaborador', status: 'Pendente', avatar: 'https://i.pravatar.cc/150?u=jessica', job: 'Designer UI/UX' },
  { id: 4, name: 'David Ross', email: 'david.r@acmecorp.com', role: 'Colaborador', status: 'Inativo', avatar: '', job: 'Analista QA' },
  { id: 5, name: 'Amanda Blake', email: 'amanda.b@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: '', job: 'Marketing' },
  { id: 6, name: 'Robert Fox', email: 'robert.f@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: '', job: 'Vendas' },
  { id: 7, name: 'Marcelo Silva', email: 'marcelo.s@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: '', job: 'Suporte' },
  { id: 8, name: 'Ana Costa', email: 'ana.c@acmecorp.com', role: 'Admin', status: 'Inativo', avatar: '', job: 'Financeiro' },
  { id: 9, name: 'Lucas Pereira', email: 'lucas.p@acmecorp.com', role: 'Colaborador', status: 'Pendente', avatar: '', job: 'Estagiário' },
  { id: 10, name: 'Fernanda Lima', email: 'fernanda.l@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: '', job: 'RH' },
  { id: 11, name: 'Bruno Souza', email: 'bruno.s@acmecorp.com', role: 'Colaborador', status: 'Ativo', avatar: '', job: 'DevOps' },
];

export const CompanyUsers: React.FC = () => {
  // --- State ---
  const [users, setUsers] = useState<CompanyUser[]>(initialUsers);
  const [search, setSearch] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modals
  const [showUserModal, setShowUserModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [userForm, setUserForm] = useState<Partial<CompanyUser>>({});
  const [isEditing, setIsEditing] = useState(false);

  // Filters
  const [filters, setFilters] = useState({
     role: '',
     status: ''
  });

  // --- Helpers ---
  const getStatusVariant = (status: string) => {
    switch(status) {
      case 'Ativo': return 'success';
      case 'Pendente': return 'warning';
      case 'Inativo': return 'neutral';
      default: return 'neutral';
    }
  };

  // --- Logic ---
  const filteredUsers = useMemo(() => {
     return users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                              user.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = filters.role ? user.role === filters.role : true;
        const matchesStatus = filters.status ? user.status === filters.status : true;
        return matchesSearch && matchesRole && matchesStatus;
     });
  }, [users, search, filters]);

  const paginatedUsers = useMemo(() => {
     const startIndex = (currentPage - 1) * itemsPerPage;
     return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleSaveUser = (e: React.FormEvent) => {
     e.preventDefault();
     if (isEditing && userForm.id) {
        setUsers(users.map(u => u.id === userForm.id ? { ...u, ...userForm } as CompanyUser : u));
     } else {
        const newUser: CompanyUser = {
           id: Math.random(),
           name: userForm.name || '',
           email: userForm.email || '',
           job: userForm.job || '',
           role: (userForm.role as any) || 'Colaborador',
           status: 'Ativo',
           avatar: ''
        };
        setUsers([newUser, ...users]);
     }
     setShowUserModal(false);
     setUserForm({});
  };

  const handleDeleteUser = (id: number) => {
     if (confirm('Tem certeza que deseja remover este usuário? Esta ação não pode ser desfeita.')) {
        setUsers(users.filter(u => u.id !== id));
     }
  };

  const openEdit = (user: CompanyUser) => {
     setUserForm(user);
     setIsEditing(true);
     setShowUserModal(true);
  };

  const openCreate = () => {
     setUserForm({});
     setIsEditing(false);
     setShowUserModal(true);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Icon name="business" size={16} />
            <span>/</span>
            <span>Empresa</span>
            <span>/</span>
            <span className="font-medium text-primary">Gestão de Usuários</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Usuários da Empresa</h2>
        </div>
        <div className="flex gap-3">
           <Button onClick={openCreate} icon={<Icon name="add" size={20} />}>Adicionar Usuário</Button>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* Filters Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
           <div className="relative w-full max-w-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                 <Icon name="search" size={20} className="text-gray-400" />
              </div>
              <input 
                 className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary" 
                 placeholder="Buscar usuários..." 
                 type="text"
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
              />
           </div>
           <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button 
                variant="secondary" 
                size="sm" 
                icon={<Icon name="filter_list" size={18} />}
                onClick={() => setShowFilterModal(true)}
              >
                 Filtros
              </Button>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Função</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        {user.avatar ? (
                           <img className="h-10 w-10 rounded-full object-cover" src={user.avatar} alt="" />
                        ) : (
                           <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                              {user.name.substring(0,2).toUpperCase()}
                           </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.job}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${user.role === 'Admin' ? 'bg-purple-50 text-purple-700 ring-purple-700/10' : 'bg-blue-50 text-blue-700 ring-blue-700/10'}`}>
                       {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getStatusVariant(user.status) as any}>
                       {user.status === 'Ativo' && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-green-600"></span>}
                       {user.status === 'Pendente' && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-yellow-600"></span>}
                       {user.status === 'Inativo' && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-gray-500"></span>}
                       {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                        <button 
                            onClick={() => openEdit(user)}
                            className="text-gray-400 hover:text-primary transition-colors p-1"
                        >
                           <Icon name="edit" size={20} />
                        </button>
                        <button 
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        >
                           <Icon name="delete" size={20} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-3 flex items-center justify-between">
           <div className="hidden sm:block">
              <p className="text-sm text-gray-700">
                 Mostrando <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> a <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredUsers.length)}</span> de <span className="font-medium">{filteredUsers.length}</span> resultados
              </p>
           </div>
           <div className="flex gap-2">
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                  Anterior
              </Button>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                  Próximo
              </Button>
           </div>
        </div>
      </div>

      {/* --- Side Modal: Create/Edit User --- */}
      {showUserModal && (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowUserModal(false)}></div>
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">
                        {isEditing ? 'Editar Usuário' : 'Novo Usuário'}
                    </h3>
                    <button onClick={() => setShowUserModal(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                        <Icon name="close" size={24} />
                    </button>
                </div>
                
                <form onSubmit={handleSaveUser} className="flex-1 flex flex-col">
                    <div className="flex-1 overflow-y-auto p-6 space-y-5">
                        <Input 
                            label="Nome Completo" 
                            placeholder="Ex: João Silva" 
                            required
                            value={userForm.name || ''}
                            onChange={e => setUserForm({...userForm, name: e.target.value})}
                        />
                        <Input 
                            label="Email Corporativo" 
                            type="email" 
                            placeholder="joao@empresa.com" 
                            required
                            value={userForm.email || ''}
                            onChange={e => setUserForm({...userForm, email: e.target.value})}
                        />
                        <Input 
                            label="Cargo / Função" 
                            placeholder="Ex: Analista de Marketing" 
                            required
                            value={userForm.job || ''}
                            onChange={e => setUserForm({...userForm, job: e.target.value})}
                        />
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Permissão de Acesso</label>
                            <select 
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                                value={userForm.role || 'Colaborador'}
                                onChange={e => setUserForm({...userForm, role: e.target.value as any})}
                            >
                                <option value="Colaborador">Colaborador (Acesso Limitado)</option>
                                <option value="Admin">Admin (Acesso Total)</option>
                            </select>
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                        <Button type="submit" fullWidth>Salvar</Button>
                        <Button type="button" variant="secondary" onClick={() => setShowUserModal(false)}>Cancelar</Button>
                    </div>
                </form>
            </div>
        </div>
      )}

      {/* --- Side Modal: Filters --- */}
      {showFilterModal && (
        <div className="fixed inset-0 z-[100] flex justify-end">
             <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowFilterModal(false)}></div>
             <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <Icon name="filter_list" size={24} className="text-primary" />
                        <h3 className="text-lg font-bold text-gray-900">Filtros de Usuários</h3>
                    </div>
                    <button onClick={() => setShowFilterModal(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                        <Icon name="close" size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Função</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.role}
                            onChange={(e) => setFilters({...filters, role: e.target.value})}
                        >
                            <option value="">Todas as funções</option>
                            <option value="Admin">Admin</option>
                            <option value="Colaborador">Colaborador</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.status}
                            onChange={(e) => setFilters({...filters, status: e.target.value})}
                        >
                            <option value="">Todos os status</option>
                            <option value="Ativo">Ativo</option>
                            <option value="Pendente">Pendente</option>
                            <option value="Inativo">Inativo</option>
                        </select>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                    <Button fullWidth onClick={() => setShowFilterModal(false)}>Aplicar Filtros</Button>
                    <Button variant="secondary" onClick={() => {
                        setFilters({ role: '', status: '' });
                        setShowFilterModal(false);
                    }}>Limpar</Button>
                </div>
             </div>
         </div>
      )}
    </div>
  );
};