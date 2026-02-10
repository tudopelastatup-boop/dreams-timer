import React from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';

const ModuleCard = ({ title, icon, description, active, price, color }: any) => (
   <div className={`flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow h-full ${!active ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-4">
         <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${color} ${!active ? 'grayscale' : ''}`}>
            <Icon name={icon} size={24} />
         </div>
         <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${active ? 'bg-green-50 text-green-700 ring-green-600/20' : 'bg-gray-100 text-gray-600 ring-gray-500/10'}`}>
            {active ? 'Ativo' : 'Inativo'}
         </span>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 flex-grow">{description}</p>
      
      <div className="mt-auto pt-4 border-t border-gray-100">
         {active ? (
            <Button variant="secondary" fullWidth className="text-gray-600">Configurar</Button>
         ) : (
            <>
               <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500">A partir de</span>
                  <span className="text-sm font-bold text-gray-900">R$ {price}<span className="text-xs font-normal text-gray-500">/mês</span></span>
               </div>
               <Button fullWidth>Solicitar Acesso</Button>
            </>
         )}
      </div>
   </div>
);

export const CompanyModules: React.FC = () => {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
          <Icon name="business" size={16} />
          <span>/</span>
          <span>Minha Empresa</span>
          <span>/</span>
          <span className="font-medium text-primary">Módulos</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Gerenciar Módulos da Empresa</h2>
        <p className="text-gray-500 mt-2">Controle o acesso aos módulos da plataforma e solicite novas funcionalidades.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         <ModuleCard 
            title="CRM" 
            icon="group" 
            description="Gestão completa de relacionamento com clientes, funil de vendas e oportunidades." 
            active={true} 
            color="bg-blue-100 text-blue-600"
         />
         <ModuleCard 
            title="Projetos" 
            icon="folder_open" 
            description="Gerenciamento ágil de projetos, tarefas, kanban e cronogramas de equipe." 
            active={true} 
            color="bg-indigo-100 text-indigo-600"
         />
         <ModuleCard 
            title="Financeiro" 
            icon="paid" 
            description="Controle de fluxo de caixa, emissão de boletos, notas fiscais e conciliação." 
            active={false} 
            price="149,00"
            color="bg-emerald-100 text-emerald-600"
         />
         <ModuleCard 
            title="Social Feed" 
            icon="rss_feed" 
            description="Rede social corporativa interna para engajamento e comunicação da equipe." 
            active={false} 
            price="89,00"
            color="bg-pink-100 text-pink-600"
         />
         <ModuleCard 
            title="Recursos Humanos" 
            icon="badge" 
            description="Gestão de colaboradores, holerites, férias e avaliação de desempenho." 
            active={false} 
            price="199,00"
            color="bg-purple-100 text-purple-600"
         />
      </div>
    </div>
  );
};