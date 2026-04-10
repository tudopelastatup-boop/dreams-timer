import React from 'react';
import { Icon } from '../../components/Icon';

const StatCard = ({ title, value, subtext, icon, color }: any) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${color}`}>
        <Icon name={icon} size={24} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="flex items-center font-medium text-green-600">
        <Icon name="trending_up" size={16} className="mr-1" />
        {subtext}
      </span>
      <span className="ml-2 text-gray-500">vs. mês anterior</span>
    </div>
  </div>
);

export const SuperAdminDashboard: React.FC = () => {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard Geral</h2>
        <p className="text-gray-500 mt-1">Visão geral da performance da plataforma.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Receita Mensal" 
          value="R$ 124.500" 
          subtext="+12.5%" 
          icon="payments" 
          color="bg-emerald-100 text-emerald-600"
        />
        <StatCard 
          title="Empresas Ativas" 
          value="42" 
          subtext="+4" 
          icon="business" 
          color="bg-blue-100 text-blue-600"
        />
        <StatCard 
          title="Total de Usuários" 
          value="1,240" 
          subtext="+8.2%" 
          icon="group" 
          color="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-bold text-gray-900">Últimas Empresas Cadastradas</h3>
               <button className="text-sm text-primary hover:underline">Ver todas</button>
            </div>
            <div className="space-y-4">
               {[1,2,3].map(i => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-white rounded-md border border-gray-200 flex items-center justify-center font-bold text-gray-500">
                           {i === 1 ? 'N' : i === 2 ? 'T' : 'O'}
                        </div>
                        <div>
                           <p className="text-sm font-bold text-gray-900">Nova Empresa {i}</p>
                           <p className="text-xs text-gray-500">Plano Enterprise</p>
                        </div>
                     </div>
                     <span className="text-xs text-gray-400">Hoje</span>
                  </div>
               ))}
            </div>
         </div>

         <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-bold text-gray-900">Status do Sistema</h3>
               <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Operacional</span>
            </div>
            <div className="space-y-4">
               <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Servidor Principal</span>
                  <span className="font-medium text-green-600">99.9% Uptime</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '99%' }}></div>
               </div>
               
               <div className="flex justify-between items-center text-sm mt-4">
                  <span className="text-gray-600">Uso de Disco</span>
                  <span className="font-medium text-blue-600">45%</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};