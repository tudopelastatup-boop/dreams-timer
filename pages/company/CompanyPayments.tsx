import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Badge } from '../../components/Badge';
import { Input } from '../../components/Input';

export const CompanyPayments: React.FC = () => {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filters, setFilters] = useState({
     status: '',
     plan: ''
  });

  const invoices = [
    { id: 'INV-2023-0012', date: '01 Out 2023', due: '15 Out 2023', value: 'R$ 4.500,00', status: 'Pago', plan: 'Enterprise' },
    { id: 'INV-2023-0011', date: '01 Set 2023', due: '15 Set 2023', value: 'R$ 4.500,00', status: 'Pago', plan: 'Enterprise' },
    { id: 'INV-2023-0010', date: '15 Ago 2023', due: '30 Ago 2023', value: 'R$ 1.250,00', status: 'Pago', plan: 'Ad-hoc' },
    { id: 'INV-2023-0009', date: '01 Ago 2023', due: '15 Ago 2023', value: 'R$ 4.500,00', status: 'Pendente', plan: 'Enterprise' },
    { id: 'INV-2023-0008', date: '01 Jul 2023', due: '15 Jul 2023', value: 'R$ 4.500,00', status: 'Pago', plan: 'Enterprise' },
    { id: 'INV-2023-0007', date: '20 Jun 2023', due: '05 Jul 2023', value: 'R$ 2.000,00', status: 'Pago', plan: 'Consultoria' },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Icon name="business" size={16} />
            <span>/</span>
            <span>Minha Empresa</span>
            <span>/</span>
            <span className="font-medium text-primary">Pagamentos</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Histórico de Faturas</h2>
        </div>
        <div className="flex gap-3">
           <Button 
                variant="secondary" 
                icon={<Icon name="filter_list" size={20} />}
                onClick={() => setShowFilterModal(true)}
            >
                Filtrar
            </Button>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
             <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                <tr>
                   <th className="px-6 py-3 font-semibold tracking-wider">ID da Fatura</th>
                   <th className="px-6 py-3 font-semibold tracking-wider">Data de Emissão</th>
                   <th className="px-6 py-3 font-semibold tracking-wider">Vencimento</th>
                   <th className="px-6 py-3 font-semibold tracking-wider">Valor</th>
                   <th className="px-6 py-3 font-semibold tracking-wider">Status</th>
                   <th className="px-6 py-3 font-semibold tracking-wider text-right">Ações</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-200 border-t border-gray-200">
                {invoices.map((inv) => (
                   <tr key={inv.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                         {inv.id}
                         <span className="ml-2 inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                            {inv.plan}
                         </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{inv.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{inv.due}</td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{inv.value}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <Badge variant={inv.status === 'Pago' ? 'success' : 'warning'}>
                            {inv.status === 'Pago' && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-green-600"></span>}
                            {inv.status === 'Pendente' && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-yellow-500"></span>}
                            {inv.status}
                         </Badge>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                         <button className="text-primary hover:text-primary-dark font-medium text-sm flex items-center justify-end gap-1 ml-auto">
                            <Icon name="picture_as_pdf" size={18} />
                            PDF
                         </button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-6 py-3">
           <div className="hidden text-sm text-gray-500 sm:block">
              Mostrando <span className="font-medium text-gray-900">1</span> a <span className="font-medium text-gray-900">6</span> de <span className="font-medium text-gray-900">12</span> resultados
           </div>
           <div className="flex flex-1 justify-between sm:justify-end gap-3">
              <Button variant="secondary" size="sm">Anterior</Button>
              <Button variant="secondary" size="sm">Próximo</Button>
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
                        <h3 className="text-lg font-bold text-gray-900">Filtros de Pagamentos</h3>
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
                        <label className="block text-sm font-medium text-gray-700 mb-2">Plano / Serviço</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.plan}
                            onChange={(e) => setFilters({...filters, plan: e.target.value})}
                        >
                            <option value="">Todos os planos</option>
                            <option value="Enterprise">Enterprise</option>
                            <option value="Professional">Professional</option>
                            <option value="Consultoria">Consultoria</option>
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
                        setFilters({ status: '', plan: '' });
                        setShowFilterModal(false);
                    }}>Limpar</Button>
                </div>
             </div>
         </div>
      )}
    </div>
  );
};