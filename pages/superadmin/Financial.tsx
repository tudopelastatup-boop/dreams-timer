import React, { useState, useMemo } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Badge } from '../../components/Badge';
import { Input } from '../../components/Input';

interface Transaction {
  id: string;
  companyName: string;
  plan: string;
  date: string;
  value: string;
  status: 'Pago' | 'Pendente' | 'Atrasado';
  type: 'Mensalidade' | 'Setup' | 'Módulo Extra';
}

const mockTransactions: Transaction[] = [
  { id: 'TRX-9821', companyName: 'Acme Corporation', plan: 'Enterprise', date: '01 Out 2023', value: 'R$ 4.500,00', status: 'Pago', type: 'Mensalidade' },
  { id: 'TRX-9820', companyName: 'Wayne Enterprises', plan: 'Enterprise', date: '01 Out 2023', value: 'R$ 4.500,00', status: 'Pago', type: 'Mensalidade' },
  { id: 'TRX-9819', companyName: 'Global Tech', plan: 'Professional', date: '28 Set 2023', value: 'R$ 1.200,00', status: 'Pendente', type: 'Mensalidade' },
  { id: 'TRX-9818', companyName: 'Stark Industries', plan: 'Trial', date: '25 Set 2023', value: 'R$ 0,00', status: 'Pago', type: 'Mensalidade' },
  { id: 'TRX-9817', companyName: 'Acme Corporation', plan: 'Enterprise', date: '15 Set 2023', value: 'R$ 500,00', status: 'Pago', type: 'Módulo Extra' },
  { id: 'TRX-9816', companyName: 'Cyberdyne Systems', plan: 'Professional', date: '10 Set 2023', value: 'R$ 1.200,00', status: 'Atrasado', type: 'Mensalidade' },
  { id: 'TRX-9815', companyName: 'Massive Dynamic', plan: 'Starter', date: '05 Set 2023', value: 'R$ 450,00', status: 'Pago', type: 'Mensalidade' },
  { id: 'TRX-9814', companyName: 'Hooli', plan: 'Enterprise', date: '01 Set 2023', value: 'R$ 4.500,00', status: 'Pago', type: 'Mensalidade' },
];

const StatCard = ({ title, value, subtext, icon, color }: any) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
        <Icon name={icon} size={20} />
      </div>
    </div>
    <div className="mt-3 text-xs text-gray-500">
      {subtext}
    </div>
  </div>
);

export const Financial: React.FC = () => {
  const [search, setSearch] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [filters, setFilters] = useState({
     status: '',
     plan: '',
     type: ''
  });

  const filteredTransactions = useMemo(() => {
     return mockTransactions.filter(t => {
        const matchesSearch = t.companyName.toLowerCase().includes(search.toLowerCase()) || 
                              t.id.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filters.status ? t.status === filters.status : true;
        const matchesPlan = filters.plan ? t.plan === filters.plan : true;
        
        return matchesSearch && matchesStatus && matchesPlan;
     });
  }, [search, filters]);

  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusVariant = (status: string) => {
      switch(status) {
          case 'Pago': return 'success';
          case 'Pendente': return 'warning';
          case 'Atrasado': return 'danger';
          default: return 'neutral';
      }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Financeiro & Faturamento</h2>
        <p className="text-gray-500 mt-1">Acompanhe a receita, faturas e pagamentos de todas as empresas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Receita Total (Mês)" 
          value="R$ 124.500,00" 
          subtext="Total faturado em Outubro" 
          icon="attach_money" 
          color="bg-green-100 text-green-600"
        />
        <StatCard 
          title="A Receber (Pendente)" 
          value="R$ 12.450,00" 
          subtext="15 faturas aguardando pagamento" 
          icon="pending" 
          color="bg-yellow-100 text-yellow-600"
        />
        <StatCard 
          title="Em Atraso" 
          value="R$ 3.600,00" 
          subtext="3 faturas vencidas" 
          icon="warning" 
          color="bg-red-100 text-red-600"
        />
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
                 placeholder="Buscar transação ou empresa..." 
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plano</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {paginatedTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                    {t.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{t.companyName}</div>
                    <div className="text-xs text-gray-500">{t.type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                     <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${t.plan === 'Enterprise' ? 'bg-purple-50 text-purple-700 ring-purple-700/10' : 'bg-blue-50 text-blue-700 ring-blue-700/10'}`}>
                        {t.plan}
                     </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {t.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {t.value}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getStatusVariant(t.status) as any}>
                        {t.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-400 hover:text-primary transition-colors">
                       <Icon name="visibility" size={20} />
                    </button>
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
                 Mostrando <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> a <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredTransactions.length)}</span> de <span className="font-medium">{filteredTransactions.length}</span> resultados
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
                onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredTransactions.length / itemsPerPage), p + 1))}
                disabled={currentPage >= Math.ceil(filteredTransactions.length / itemsPerPage)}
              >
                  Próximo
              </Button>
           </div>
        </div>
      </div>

      {/* --- Side Modal: Filters --- */}
      {showFilterModal && (
        <div className="fixed inset-0 z-[100] flex justify-end">
             <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowFilterModal(false)}></div>
             <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <Icon name="filter_list" size={24} className="text-primary" />
                        <h3 className="text-lg font-bold text-gray-900">Filtros Financeiros</h3>
                    </div>
                    <button onClick={() => setShowFilterModal(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                        <Icon name="close" size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status do Pagamento</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.status}
                            onChange={(e) => setFilters({...filters, status: e.target.value})}
                        >
                            <option value="">Todos os status</option>
                            <option value="Pago">Pago</option>
                            <option value="Pendente">Pendente</option>
                            <option value="Atrasado">Atrasado</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Plano</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.plan}
                            onChange={(e) => setFilters({...filters, plan: e.target.value})}
                        >
                            <option value="">Todos os planos</option>
                            <option value="Enterprise">Enterprise</option>
                            <option value="Professional">Professional</option>
                            <option value="Starter">Starter</option>
                            <option value="Trial">Trial</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Período</label>
                        <div className="grid grid-cols-2 gap-3">
                           <Input type="date" placeholder="De" />
                           <Input type="date" placeholder="Até" />
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                    <Button fullWidth onClick={() => setShowFilterModal(false)}>Aplicar Filtros</Button>
                    <Button variant="secondary" onClick={() => {
                        setFilters({ status: '', plan: '', type: '' });
                        setShowFilterModal(false);
                    }}>Limpar</Button>
                </div>
             </div>
         </div>
      )}
    </div>
  );
};