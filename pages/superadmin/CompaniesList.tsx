import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

export const CompaniesList: React.FC = () => {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({});

  const companies = [
    { id: 1, name: 'Acme Corporation', email: 'contato@acme.com', plan: 'Enterprise', created: '12 Mai 2023', status: 'Ativo', initial: 'A', color: 'bg-indigo-50 text-indigo-600' },
    { id: 2, name: 'Global Tech Solutions', email: 'financeiro@globaltech.com', plan: 'Pro Plan', created: '28 Jun 2023', status: 'Ativo', initial: 'G', color: 'bg-blue-50 text-blue-600' },
    { id: 3, name: 'Stark Industries', email: 'admin@stark.io', plan: 'Trial', created: '15 Set 2023', status: 'Inativo', initial: 'S', color: 'bg-slate-100 text-slate-500' },
    { id: 4, name: 'Wayne Enterprises', email: 'bruce@wayne.com', plan: 'Enterprise', created: '02 Out 2023', status: 'Ativo', initial: 'W', color: 'bg-amber-50 text-amber-600' },
  ];

  const handleRowClick = (id: number) => {
    navigate(`/superadmin/companies/${id}/details`);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate creation
    setShowCreateModal(false);
  };

  return (
    <div>
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Listagem de Empresas</h2>
                <p className="text-gray-500 mt-1">Gerencie todas as empresas e organizações cadastradas na plataforma.</p>
            </div>
            <button 
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-all"
            >
                <Icon name="add" size={20} />
                Nova Empresa
            </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <div className="relative max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Icon name="search" size={20} />
                    </span>
                    <input 
                        className="block w-full rounded-lg border-gray-200 bg-white py-2 pl-10 pr-3 text-sm focus:border-primary focus:ring-primary focus:outline-none focus:ring-1" 
                        placeholder="Buscar por nome, CNPJ ou responsável..." 
                        type="text"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                            <th className="px-6 py-4 font-semibold">Nome da Empresa</th>
                            <th className="px-6 py-4 font-semibold">Plano</th>
                            <th className="px-6 py-4 font-semibold">Data de Cadastro</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {companies.map((company) => (
                            <tr 
                                key={company.id} 
                                onClick={() => handleRowClick(company.id)}
                                className="hover:bg-gray-50/80 transition-colors cursor-pointer group"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center font-bold ${company.color}`}>
                                            {company.initial}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{company.name}</div>
                                            <div className="text-xs text-gray-500">{company.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${company.plan === 'Enterprise' ? 'bg-purple-50 text-purple-700 ring-purple-700/10' : company.plan === 'Trial' ? 'bg-gray-50 text-gray-700 ring-gray-700/10' : 'bg-blue-50 text-blue-700 ring-blue-700/10'}`}>
                                        {company.plan}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{company.created}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${company.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${company.status === 'Ativo' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                                        {company.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); /* Logic for menu */ }}
                                        className="inline-flex items-center justify-center rounded-md p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 transition-colors"
                                    >
                                        <Icon name="more_vert" size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
                <span className="text-sm text-gray-500">Mostrando 1-4 de 42 empresas</span>
                <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm font-medium rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-50 text-gray-600">Anterior</button>
                    <button className="px-3 py-1 text-sm font-medium rounded border border-gray-200 bg-white hover:bg-gray-50 text-gray-600">Próximo</button>
                </div>
            </div>
        </div>

        {/* Create Company Modal */}
        {showCreateModal && (
            <div className="fixed inset-0 z-[100] flex justify-end">
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowCreateModal(false)}></div>
                <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900">Nova Empresa</h3>
                        <button onClick={() => setShowCreateModal(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                            <Icon name="close" size={24} />
                        </button>
                    </div>
                    
                    <form onSubmit={handleCreateSubmit} className="flex-1 flex flex-col">
                        <div className="flex-1 overflow-y-auto p-6 space-y-5">
                            <Input label="Nome da Empresa" placeholder="Ex: Acme Corp" required />
                            <Input label="CNPJ" placeholder="00.000.000/0000-00" required />
                            <Input label="Email do Responsável" type="email" placeholder="admin@empresa.com" required />
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Plano Inicial</label>
                                <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary">
                                    <option value="Starter">Starter</option>
                                    <option value="Professional">Professional</option>
                                    <option value="Enterprise">Enterprise</option>
                                </select>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                            <Button type="submit" fullWidth>Cadastrar Empresa</Button>
                            <Button type="button" variant="secondary" onClick={() => setShowCreateModal(false)}>Cancelar</Button>
                        </div>
                    </form>
                </div>
            </div>
        )}
    </div>
  );
};