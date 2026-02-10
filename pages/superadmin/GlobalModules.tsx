import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Input } from '../../components/Input';
import { Badge } from '../../components/Badge';

interface SystemModule {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
  status: 'Ativo' | 'Inativo';
  color: string;
}

export const GlobalModules: React.FC = () => {
  const [modules, setModules] = useState<SystemModule[]>([
    { id: '1', title: 'CRM', icon: 'group', description: 'Gestão completa de relacionamento com clientes, funil de vendas e oportunidades.', price: '99,00', status: 'Ativo', color: 'bg-blue-100 text-blue-600' },
    { id: '2', title: 'Projetos', icon: 'folder_open', description: 'Gerenciamento ágil de projetos, tarefas, kanban e cronogramas de equipe.', price: '89,00', status: 'Ativo', color: 'bg-indigo-100 text-indigo-600' },
    { id: '3', title: 'Financeiro', icon: 'paid', description: 'Controle de fluxo de caixa, emissão de boletos, notas fiscais e conciliação.', price: '149,00', status: 'Ativo', color: 'bg-emerald-100 text-emerald-600' },
    { id: '4', title: 'Social Feed', icon: 'rss_feed', description: 'Rede social corporativa interna para engajamento e comunicação da equipe.', price: '49,00', status: 'Inativo', color: 'bg-pink-100 text-pink-600' },
    { id: '5', title: 'Recursos Humanos', icon: 'badge', description: 'Gestão de colaboradores, holerites, férias e avaliação de desempenho.', price: '199,00', status: 'Ativo', color: 'bg-purple-100 text-purple-600' },
  ]);

  const [editingModule, setEditingModule] = useState<SystemModule | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingModule) {
      setModules(modules.map(m => m.id === editingModule.id ? editingModule : m));
      setEditingModule(null);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Módulos Globais do Sistema</h2>
        <p className="text-gray-500 mt-1">Gerencie os módulos disponíveis para contratação, seus preços e descrições.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {modules.map((module) => (
           <div key={module.id} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow h-full relative group">
              <div className="flex items-start justify-between mb-4">
                 <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${module.color}`}>
                    <Icon name={module.icon} size={24} />
                 </div>
                 <Badge variant={module.status === 'Ativo' ? 'success' : 'neutral'}>
                    {module.status}
                 </Badge>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">{module.title}</h3>
              <p className="text-sm text-gray-500 mb-6 flex-grow">{module.description}</p>
              
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                 <div className="flex flex-col">
                    <span className="text-xs text-gray-500">Valor Mensal</span>
                    <span className="text-lg font-bold text-gray-900">R$ {module.price}</span>
                 </div>
                 <Button size="sm" variant="secondary" onClick={() => setEditingModule(module)}>
                    <Icon name="edit" size={16} />
                 </Button>
              </div>
           </div>
        ))}
      </div>

      {/* Edit Module Modal */}
      {editingModule && (
        <div className="fixed inset-0 z-[100] flex justify-end">
             <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setEditingModule(null)}></div>
             <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">Editar Módulo</h3>
                    <button onClick={() => setEditingModule(null)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                        <Icon name="close" size={24} />
                    </button>
                </div>

                <form onSubmit={handleSave} className="flex-1 flex flex-col">
                    <div className="flex-1 overflow-y-auto p-6 space-y-5">
                        <Input 
                            label="Nome do Módulo" 
                            value={editingModule.title} 
                            onChange={(e) => setEditingModule({...editingModule, title: e.target.value})}
                            required
                        />
                        
                        <div>
                           <label className="block text-sm font-medium text-gray-700 mb-1.5">Descrição Comercial</label>
                           <textarea 
                              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-24"
                              value={editingModule.description}
                              onChange={(e) => setEditingModule({...editingModule, description: e.target.value})}
                           />
                        </div>

                        <Input 
                            label="Preço Mensal (R$)" 
                            value={editingModule.price} 
                            onChange={(e) => setEditingModule({...editingModule, price: e.target.value})}
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Status de Disponibilidade</label>
                            <select 
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                                value={editingModule.status}
                                onChange={(e) => setEditingModule({...editingModule, status: e.target.value as any})}
                            >
                                <option value="Ativo">Ativo (Visível para venda)</option>
                                <option value="Inativo">Inativo (Oculto)</option>
                            </select>
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                        <Button type="submit" fullWidth>Salvar Alterações</Button>
                        <Button variant="secondary" type="button" onClick={() => setEditingModule(null)}>Cancelar</Button>
                    </div>
                </form>
             </div>
         </div>
      )}
    </div>
  );
};