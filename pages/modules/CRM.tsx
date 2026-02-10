import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

// --- Types ---

interface Status {
  id: string;
  name: string;
  color: string; // Tailwind class OR Hex code
  description: string;
}

interface Activity {
  id: string;
  type: 'comment' | 'status_change' | 'system';
  user: string;
  avatar?: string;
  content: string;
  date: string;
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'image' | 'doc';
  date: string;
}

interface Lead {
  id: string;
  title: string;
  subtitle: string; // Used as Description
  value: string;
  statusId: string;
  priority?: boolean;
  timeAgo?: string;
  assignee: string; 
  color: string; 
  email: string;
  phone: string;
}

// --- Mock Data Helpers ---

const generateMockLeads = (count: number): Lead[] => {
  const leads: Lead[] = [];
  const names = ['Tech Solutions', 'Padaria Central', 'Global Logistics', 'BlueSoft', 'StartUp One', 'Mercado Livre', 'Alpha Construções', 'Beta Farmácia', 'Delta Consultoria', 'Omega Varejo'];
  const assignees = ['RM', 'AM', 'JS', 'CP', 'TR'];
  const colors = ['bg-indigo-100 text-indigo-600', 'bg-green-100 text-green-600', 'bg-blue-100 text-blue-600', 'bg-orange-100 text-orange-600', 'bg-purple-100 text-purple-600'];
  const statuses = ['1', '2', '3', '4'];
  
  for (let i = 0; i < count; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomAssigneeIndex = Math.floor(Math.random() * assignees.length);
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    leads.push({
      id: `mock-${i}`,
      title: `${randomName} ${i + 1}`,
      subtitle: `Descrição detalhada do lead ${i + 1} para testes de paginação e filtros.`,
      value: `R$ ${(Math.random() * 10000).toFixed(2).replace('.', ',')}`,
      statusId: randomStatus,
      priority: Math.random() > 0.8,
      timeAgo: `Há ${Math.floor(Math.random() * 10)}d`,
      assignee: assignees[randomAssigneeIndex],
      color: colors[randomAssigneeIndex],
      email: `contato${i}@empresa.com`,
      phone: `(11) 9${Math.floor(Math.random() * 90000)}-${Math.floor(Math.random() * 9000)}`
    });
  }
  return leads;
};

// --- Mock Data ---

const initialStatuses: Status[] = [
  { id: '1', name: 'Novo', color: 'bg-blue-500', description: 'Leads que acabaram de entrar e ainda não foram contactados.' },
  { id: '2', name: 'Em Contato', color: 'bg-yellow-500', description: 'Primeiro contato realizado, aguardando resposta ou agendamento.' },
  { id: '3', name: 'Proposta', color: 'bg-purple-500', description: 'Proposta comercial enviada, em negociação de valores.' },
  { id: '4', name: 'Fechado', color: 'bg-emerald-500', description: 'Contrato assinado e venda realizada com sucesso.' },
];

const initialLeads: Lead[] = generateMockLeads(45); // Generating 45 leads

const mockActivities: Activity[] = [
  { id: '1', type: 'comment', user: 'Ricardo Mendes', content: 'Cliente solicitou reunião para apresentar a proposta técnica.', date: 'Hoje, 14:30' },
  { id: '2', type: 'status_change', user: 'Sistema', content: 'Alterou o status de "Novo" para "Em Contato"', date: 'Ontem, 09:15' },
  { id: '3', type: 'system', user: 'Sistema', content: 'Lead criado via Formulário Web', date: '12/05/2023' },
];

const mockAttachments: Attachment[] = [
  { id: '1', name: 'proposta_comercial_v1.pdf', size: '2.4 MB', type: 'pdf', date: '12/05/2023' },
  { id: '2', name: 'briefing_inicial.docx', size: '500 KB', type: 'doc', date: '12/05/2023' },
];

const mockResponsibles = [
  { id: 1, name: 'Ricardo Mendes', role: 'Vendedor', avatar: 'https://i.pravatar.cc/150?u=rm' },
  { id: 2, name: 'Amanda Silva', role: 'Gerente', avatar: 'https://i.pravatar.cc/150?u=am' },
];

// --- Helpers ---

const isHex = (color: string) => color.startsWith('#');

const getStatusStyles = (color: string) => {
  if (isHex(color)) {
    return {
      badge: {
        style: { backgroundColor: `${color}20`, color: color, border: `1px solid ${color}40` },
        className: 'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium'
      },
      dot: {
        style: { backgroundColor: color },
        className: 'h-2.5 w-2.5 rounded-full'
      },
      ring: {
        style: { borderColor: color },
        className: 'border-l-4'
      }
    };
  }
  
  const textColor = color.replace('bg-', 'text-').replace('500', '700');
  return {
    badge: {
      className: `inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${textColor} bg-gray-50 ring-gray-500/10`
    },
    dot: {
      className: `h-2.5 w-2.5 rounded-full ${color}`
    },
    ring: {
      className: `border-l-4 ${color.replace('bg-', 'border-')}`
    }
  };
};

export const CRM: React.FC = () => {
  const location = useLocation();
  const isListView = location.pathname.includes('/list');
  
  // State
  const [statuses, setStatuses] = useState<Status[]>(initialStatuses);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  
  // Filtering & Pagination State
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    statusId: '',
    assignee: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Modal States
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isManageStatusOpen, setIsManageStatusOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<Status | null | 'new'>(null);
  const [columnMenuOpen, setColumnMenuOpen] = useState<string | null>(null);

  // Lead Details Modal Specific State
  const [activeTab, setActiveTab] = useState<'timeline' | 'attachments' | 'responsibles'>('timeline');
  const [leadForm, setLeadForm] = useState<Partial<Lead>>({});

  // Drag & Drop State
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  // Form State for Color Picker
  const [customColor, setCustomColor] = useState<string>('#000000');
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Initialize lead form when selected
  useEffect(() => {
    if (selectedLead) {
        setLeadForm(selectedLead);
        setActiveTab('timeline');
    }
  }, [selectedLead]);

  // Derived State: Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = lead.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                            lead.email.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.statusId ? lead.statusId === filters.statusId : true;
      const matchesAssignee = filters.assignee ? lead.assignee === filters.assignee : true;
      
      return matchesSearch && matchesStatus && matchesAssignee;
    });
  }, [leads, filters]);

  // Derived State: Pagination (Only for List View)
  const paginatedLeads = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredLeads.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredLeads, currentPage]);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  // Handlers
  const getLeadsByStatus = (statusId: string) => filteredLeads.filter(l => l.statusId === statusId);

  const handleNewLead = () => {
     const newLead: Lead = {
        id: Math.random().toString(),
        title: 'Novo Lead',
        subtitle: '',
        value: 'R$ 0,00',
        statusId: statuses[0].id,
        assignee: 'EU',
        color: 'bg-gray-100 text-gray-600',
        email: '',
        phone: ''
     };
     setSelectedLead(newLead);
  };

  const handleSaveStatus = (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
     const formData = new FormData(e.currentTarget);
     const name = formData.get('name') as string;
     const description = formData.get('description') as string;
     let color = formData.get('color') as string;
     
     if (color === 'custom') color = customColor;

     if (editingStatus === 'new') {
        const newStatus: Status = {
           id: Math.random().toString(),
           name,
           description,
           color,
        };
        setStatuses([...statuses, newStatus]);
     } else if (editingStatus && typeof editingStatus === 'object') {
        setStatuses(statuses.map(s => s.id === editingStatus.id ? { ...s, name, description, color } : s));
     }
     setEditingStatus(null);
     setShowColorPicker(false);
  };

  const handleDeleteStatus = (id: string) => {
     if (confirm('Tem certeza? Os leads nesta coluna ficarão sem status.')) {
        setStatuses(statuses.filter(s => s.id !== id));
     }
  };

  const isFilterActive = filters.statusId || filters.assignee; // Search is now separate in header

  // Sort / Drag Drop
  const handleSort = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    let _statuses = [...statuses];
    const draggedItemContent = _statuses.splice(dragItem.current, 1)[0];
    _statuses.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = dragOverItem.current;
    dragOverItem.current = null;
    setStatuses(_statuses);
  };

  const onDragStart = (e: React.DragEvent, index: number) => { dragItem.current = index; };
  const onDragEnter = (e: React.DragEvent, index: number) => { dragOverItem.current = index; e.preventDefault(); handleSort(); };
  const onDragEnd = () => { dragItem.current = null; dragOverItem.current = null; };

  // Current Status Logic for Modal Header
  const currentStatus = statuses.find(s => s.id === leadForm.statusId);
  const currentStatusStyles = currentStatus ? getStatusStyles(currentStatus.color) : null;
  const currentStatusBg = isHex(currentStatus?.color || '') 
      ? currentStatus?.color 
      : currentStatus?.color.replace('bg-', '').replace('-500', '');

  return (
    <div className="flex flex-col h-full relative" onClick={() => setColumnMenuOpen(null)}>
      {/* Header */}
      <div className="mb-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shrink-0">
        <div>
           <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
             <Icon name="group" size={16} />
             <span>/</span>
             <span className="font-medium text-primary">Funil de Vendas</span>
           </div>
           <h2 className="text-2xl font-bold tracking-tight text-gray-900">
             {isListView ? 'Todos os Leads' : 'Funil de Vendas'}
           </h2>
        </div>
        
        {/* Actions Bar - Wraps on small screens */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
             {/* Quick Search Input */}
             <div className="relative flex-1 sm:flex-initial">
                <Icon name="search" size={20} className="absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Buscar lead..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-white text-gray-900 shadow-sm"
                  value={filters.search}
                  onChange={(e) => setFilters({...filters, search: e.target.value})}
                />
             </div>

            <div className="flex gap-3 overflow-x-auto pb-1 sm:pb-0">
                <button 
                    onClick={() => setShowFilters(true)}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shadow-sm ${
                        isFilterActive 
                        ? 'border-primary bg-primary/5 text-primary' 
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    <Icon name="filter_list" size={20} />
                    Filtros
                    {isFilterActive && <div className="w-2 h-2 rounded-full bg-primary" />}
                </button>
                {!isListView && (
                    <button 
                      onClick={() => setIsManageStatusOpen(true)}
                      className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap shadow-sm"
                    >
                        <Icon name="settings" size={20} />
                        Status
                    </button>
                )}
                <Button onClick={handleNewLead} icon={<Icon name="add" size={20} />} className="whitespace-nowrap shadow-sm">Novo Lead</Button>
            </div>
        </div>
      </div>

      {/* Content - Main Area */}
      {isListView ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
            <div className="overflow-auto flex-1 custom-scrollbar">
                <table className="w-full text-left">
                    <thead className="sticky top-0 bg-gray-50 z-10">
                        <tr className="border-b border-gray-200">
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Lead / Empresa</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Valor</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Contato</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Responsável</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {paginatedLeads.map((lead) => {
                           const status = statuses.find(s => s.id === lead.statusId);
                           const styles = status ? getStatusStyles(status.color) : null;
                           return (
                            <tr key={lead.id} onClick={() => setSelectedLead(lead)} className="hover:bg-gray-50 transition-colors cursor-pointer">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">{lead.title}</p>
                                        <p className="text-xs text-gray-500 truncate max-w-[200px]">{lead.subtitle}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {styles && (
                                        <span className={styles.badge.className} style={styles.badge.style}>
                                            {status?.name || 'Desconhecido'}
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-700">
                                    {lead.value}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="flex flex-col">
                                        <span>{lead.email}</span>
                                        <span className="text-xs">{lead.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${lead.color}`}>
                                        {lead.assignee}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary p-2">
                                        <Icon name="more_vert" size={20} />
                                    </button>
                                </td>
                            </tr>
                           );
                        })}
                    </tbody>
                </table>
            </div>
            
            {/* Pagination Footer - Updated Style */}
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between shrink-0">
               <div className="hidden sm:block">
                  <span className="text-sm text-gray-700">
                      Mostrando <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> a <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredLeads.length)}</span> de <span className="font-medium">{filteredLeads.length}</span> resultados
                  </span>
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
      ) : (
        /* Kanban Board Container - Fixed Height with Horizontal Scroll */
        <div className="flex-1 overflow-hidden flex flex-col -mr-6 md:-mr-8 pr-6 md:pr-8 pb-1">
            <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar pb-2">
                <div className="flex h-full gap-6 px-1" style={{ minWidth: 'max-content' }}>
                    {statuses.map((status) => {
                    const statusLeads = getLeadsByStatus(status.id);
                    const styles = getStatusStyles(status.color);
                    return (
                        <div key={status.id} className="w-[320px] flex-shrink-0 flex flex-col h-full group/column">
                            {/* Column Header */}
                            <div className="relative flex items-center justify-between px-1 mb-3 shrink-0">
                                <div className="flex items-center gap-2 group/tooltip relative">
                                    <span className={styles.dot.className} style={styles.dot.style}></span>
                                    <h3 className="font-semibold text-gray-700">{status.name} ({statusLeads.length})</h3>
                                    {status.description && (
                                        <div className="absolute left-0 -top-8 hidden group-hover/tooltip:block z-20 w-48 bg-gray-800 text-white text-xs p-2 rounded shadow-lg pointer-events-none whitespace-normal">
                                        {status.description}
                                        <div className="absolute bottom-[-4px] left-3 w-2 h-2 bg-gray-800 rotate-45"></div>
                                        </div>
                                    )}
                                </div>
                                
                                <div className="relative">
                                    <button 
                                        onClick={(e) => {
                                        e.stopPropagation();
                                        setColumnMenuOpen(columnMenuOpen === status.id ? null : status.id);
                                        }}
                                        className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100 opacity-0 group-hover/column:opacity-100 transition-opacity"
                                    >
                                        <Icon name="more_horiz" size={20} />
                                    </button>
                                    
                                    {columnMenuOpen === status.id && (
                                        <div className="absolute right-0 top-8 w-40 bg-white rounded-lg shadow-lg border border-gray-100 z-30 py-1 animate-in fade-in zoom-in-95 duration-100">
                                        <button 
                                            onClick={() => { setIsManageStatusOpen(true); setEditingStatus(status); }}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                            <Icon name="edit" size={16} /> Editar
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteStatus(status.id)}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                        >
                                            <Icon name="delete" size={16} /> Excluir
                                        </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Column Content (Scrollable) */}
                            <div className="flex-1 overflow-y-auto custom-scrollbar px-1 pb-2">
                                <div className="flex flex-col gap-3">
                                    {statusLeads.length === 0 ? (
                                        <div className="border-2 border-dashed border-gray-200 rounded-xl h-24 flex items-center justify-center">
                                            <span className="text-xs text-gray-400">Arraste um card aqui</span>
                                        </div>
                                    ) : (
                                        statusLeads.map(lead => (
                                            <div key={lead.id} onClick={() => setSelectedLead(lead)} className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow shrink-0 ${lead.priority ? 'border-l-4 border-l-primary ring-2 ring-primary/10' : ''}`}>
                                                <div className="flex justify-between items-start mb-2">
                                                    {lead.priority ? (
                                                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">Alta Prioridade</span>
                                                    ) : (
                                                        <span></span>
                                                    )}
                                                    {lead.timeAgo && <span className="text-[10px] text-gray-400">{lead.timeAgo}</span>}
                                                </div>
                                                <h4 className="font-bold text-sm text-gray-900 mb-1">{lead.title}</h4>
                                                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{lead.subtitle}</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-gray-700">{lead.value}</span>
                                                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${lead.color}`}>
                                                        {lead.assignee}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                    })}
                </div>
            </div>
        </div>
      )}

      {/* --- SIDE MODAL: Filter Options --- */}
      {showFilters && (
         <div className="fixed inset-0 z-[100] flex justify-end">
             <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowFilters(false)}></div>
             <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <Icon name="filter_list" size={24} className="text-primary" />
                        <h3 className="text-lg font-bold text-gray-900">Filtros Avançados</h3>
                    </div>
                    <button onClick={() => setShowFilters(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                        <Icon name="close" size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status do Lead</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.statusId}
                            onChange={(e) => setFilters({...filters, statusId: e.target.value})}
                        >
                            <option value="">Todos os status</option>
                            {statuses.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Responsável</label>
                        <select 
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                            value={filters.assignee}
                            onChange={(e) => setFilters({...filters, assignee: e.target.value})}
                        >
                            <option value="">Todos os responsáveis</option>
                            <option value="RM">Ricardo Mendes</option>
                            <option value="AM">Amanda Silva</option>
                            <option value="JS">João Souza</option>
                        </select>
                    </div>

                    {/* Additional mock filters can go here */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Data de Criação</label>
                        <Input type="date" className="mb-2" />
                        <Input type="date" />
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                    <Button fullWidth onClick={() => setShowFilters(false)}>Aplicar Filtros</Button>
                    <Button variant="secondary" onClick={() => {
                        setFilters({ search: filters.search, statusId: '', assignee: '' });
                        setShowFilters(false);
                    }}>Limpar</Button>
                </div>
             </div>
         </div>
      )}

      {/* --- MODAL 1: Lead Details --- */}
      {selectedLead && (
         <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setSelectedLead(null)}></div>
            <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
               
               {/* Header */}
               <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
                  <div className="flex items-center gap-3">
                     <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Icon name="person" size={24} />
                     </div>
                     <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-none mb-1">{leadForm.title}</h3>
                        <p className="text-xs text-gray-500">Criado em 12/05/2023</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="relative">
                         {/* Status Selector with Dynamic Color */}
                         <select 
                            className={`rounded-full py-1.5 pl-3 pr-8 text-xs font-bold uppercase tracking-wider text-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200 ${
                                currentStatus?.color.includes('blue') ? 'bg-blue-500' :
                                currentStatus?.color.includes('yellow') ? 'bg-yellow-500' :
                                currentStatus?.color.includes('purple') ? 'bg-purple-500' :
                                currentStatus?.color.includes('emerald') ? 'bg-emerald-500' :
                                isHex(currentStatus?.color || '') ? '' : 'bg-gray-500'
                            }`}
                            style={isHex(currentStatus?.color || '') ? { backgroundColor: currentStatus?.color } : {}}
                            value={leadForm.statusId}
                            onChange={(e) => setLeadForm({...leadForm, statusId: e.target.value})}
                         >
                            {statuses.map(s => (
                               <option key={s.id} value={s.id} className="text-gray-900 bg-white">{s.name}</option>
                            ))}
                         </select>
                         <Icon name="expand_more" size={16} className="absolute right-2 top-1.5 text-white pointer-events-none" />
                     </div>
                     <button onClick={() => setSelectedLead(null)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
                        <Icon name="close" size={24} />
                     </button>
                  </div>
               </div>
               
               <div className="flex-1 overflow-hidden flex flex-col bg-white">
                  
                  {/* General Info Fields */}
                  <div className="p-6 space-y-4 border-b border-gray-100">
                      <Input 
                         label="Nome do Lead / Empresa"
                         value={leadForm.title}
                         onChange={(e) => setLeadForm({...leadForm, title: e.target.value})}
                         placeholder="Nome do cliente"
                         className="font-medium"
                      />
                      <Input 
                         label="Telefone / Contato"
                         startIcon="call"
                         value={leadForm.phone}
                         onChange={(e) => setLeadForm({...leadForm, phone: e.target.value})}
                         placeholder="(00) 00000-0000"
                      />
                      <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Descrição</label>
                        <textarea 
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-20 placeholder-gray-400"
                            placeholder="Adicione detalhes sobre a negociação..."
                            value={leadForm.subtitle}
                            onChange={(e) => setLeadForm({...leadForm, subtitle: e.target.value})}
                        ></textarea>
                      </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-gray-100 px-6">
                      <button 
                         onClick={() => setActiveTab('timeline')}
                         className={`mr-6 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'timeline' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                      >
                         <Icon name="history" size={18} />
                         Histórico
                      </button>
                      <button 
                         onClick={() => setActiveTab('responsibles')}
                         className={`mr-6 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'responsibles' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                      >
                         <Icon name="group" size={18} />
                         Responsáveis
                      </button>
                      <button 
                         onClick={() => setActiveTab('attachments')}
                         className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'attachments' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                      >
                         <Icon name="attach_file" size={18} />
                         Anexos
                         <span className="ml-1 bg-gray-100 text-gray-600 py-0.5 px-1.5 rounded-full text-[10px]">2</span>
                      </button>
                  </div>

                  {/* Dynamic Content Area */}
                  <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/50 p-6">
                      
                      {activeTab === 'timeline' && (
                          <div className="flex flex-col h-full">
                              <div className="flex-1 space-y-6 pb-4">
                                  {mockActivities.map((activity) => (
                                      <div key={activity.id} className="relative flex gap-4">
                                          {/* Timeline Line */}
                                          <div className="absolute left-[19px] top-8 bottom-[-24px] w-px bg-gray-200 last:hidden"></div>
                                          
                                          <div className={`relative z-10 h-10 w-10 flex-shrink-0 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${activity.type === 'system' ? 'bg-gray-100 text-gray-500' : 'bg-blue-100 text-primary'}`}>
                                              {activity.type === 'comment' ? (
                                                  <Icon name="chat_bubble" size={18} />
                                              ) : activity.type === 'status_change' ? (
                                                  <Icon name="swap_horiz" size={18} />
                                              ) : (
                                                  <Icon name="settings" size={18} />
                                              )}
                                          </div>
                                          <div className="flex-1">
                                              <div className="flex items-center gap-2 mb-1">
                                                  <span className="text-sm font-bold text-gray-900">{activity.user}</span>
                                                  <span className="text-xs text-gray-400">{activity.date}</span>
                                              </div>
                                              <div className="bg-white p-3 rounded-lg rounded-tl-none border border-gray-200 shadow-sm text-sm text-gray-700">
                                                  {activity.content}
                                              </div>
                                          </div>
                                      </div>
                                  ))}
                              </div>

                              {/* New Comment Input */}
                              <div className="mt-auto pt-4 border-t border-gray-200 bg-gray-50/50">
                                  <div className="relative">
                                      <textarea 
                                          className="w-full rounded-xl border-gray-300 bg-white p-3 pr-12 text-sm focus:border-primary focus:ring-1 focus:ring-primary shadow-sm resize-none"
                                          placeholder="Escreva uma observação..."
                                          rows={2}
                                      ></textarea>
                                      <button className="absolute right-2 bottom-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
                                          <Icon name="send" size={18} />
                                      </button>
                                  </div>
                              </div>
                          </div>
                      )}

                      {activeTab === 'responsibles' && (
                          <div className="space-y-4">
                              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 items-start">
                                  <Icon name="info" className="text-blue-500 mt-0.5" size={18} />
                                  <p className="text-xs text-blue-700">Estes são os colaboradores da sua empresa responsáveis por este lead. Eles receberão notificações sobre atualizações.</p>
                              </div>

                              <div className="space-y-2">
                                  {mockResponsibles.map(user => (
                                      <div key={user.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                                          <div className="flex items-center gap-3">
                                              <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full border border-gray-200" />
                                              <div>
                                                  <p className="text-sm font-bold text-gray-900">{user.name}</p>
                                                  <p className="text-xs text-gray-500">{user.role}</p>
                                              </div>
                                          </div>
                                          <button className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors">
                                              <Icon name="remove_circle_outline" size={20} />
                                          </button>
                                      </div>
                                  ))}
                              </div>

                              <button className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-primary hover:text-primary hover:bg-white transition-colors flex items-center justify-center gap-2">
                                  <Icon name="add" size={18} />
                                  Adicionar Responsável
                              </button>
                          </div>
                      )}

                      {activeTab === 'attachments' && (
                          <div className="space-y-4">
                              <button className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 hover:border-primary hover:text-primary hover:bg-blue-50/50 transition-all group">
                                  <div className="p-3 bg-gray-100 rounded-full mb-2 group-hover:bg-white group-hover:shadow-sm transition-all">
                                      <Icon name="cloud_upload" size={24} />
                                  </div>
                                  <span className="text-sm font-medium">Clique para adicionar arquivos</span>
                                  <span className="text-xs opacity-70 mt-1">PDF, Imagens ou DOCX (Max 5MB)</span>
                              </button>

                              <div className="space-y-3">
                                  {mockAttachments.map(file => (
                                      <div key={file.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300 transition-colors">
                                          <div className="flex items-center gap-3">
                                              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${file.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                                  <Icon name={file.type === 'pdf' ? 'picture_as_pdf' : 'description'} size={20} />
                                              </div>
                                              <div>
                                                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                                  <p className="text-xs text-gray-500">{file.size} • {file.date}</p>
                                              </div>
                                          </div>
                                          <div className="flex gap-1">
                                              <button className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                                                  <Icon name="download" size={20} />
                                              </button>
                                              <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                  <Icon name="delete" size={20} />
                                              </button>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      )}
                  </div>
               </div>

               {/* Footer */}
               <div className="p-6 border-t border-gray-100 bg-white">
                  <div className="flex gap-3">
                     <Button fullWidth onClick={() => setSelectedLead(null)}>Salvar</Button>
                     <Button variant="secondary" onClick={() => setSelectedLead(null)}>Cancelar</Button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* --- MODAL 2: Manage Status List --- */}
      {isManageStatusOpen && !editingStatus && (
         <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setIsManageStatusOpen(false)}></div>
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                   <h3 className="text-lg font-bold text-gray-900">Gerenciar Status</h3>
                   <button onClick={() => setIsManageStatusOpen(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                      <Icon name="close" size={24} />
                   </button>
                </div>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
                   <p className="text-xs text-gray-500 mb-3 px-1">Arraste para reordenar os status do funil.</p>
                   <div className="space-y-3">
                      {statuses.map((status, index) => {
                         const styles = getStatusStyles(status.color);
                         return (
                         <div 
                            key={status.id} 
                            className="group flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:shadow-sm hover:border-gray-300 transition-all cursor-move"
                            draggable
                            onDragStart={(e) => onDragStart(e, index)}
                            onDragEnter={(e) => onDragEnter(e, index)}
                            onDragEnd={onDragEnd}
                            onDragOver={(e) => e.preventDefault()}
                         >
                            <div className="flex items-center gap-3">
                               <div className="text-gray-300 hover:text-gray-500">
                                  <Icon name="drag_indicator" size={20} />
                               </div>
                               <div className={styles.dot.className} style={styles.dot.style}></div>
                               <div>
                                  <p className="text-sm font-medium text-gray-900">{status.name}</p>
                                  <p className="text-xs text-gray-500 truncate max-w-[180px]">{status.description}</p>
                               </div>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                               <button onClick={() => setEditingStatus(status)} className="p-1.5 text-gray-400 hover:text-primary rounded hover:bg-primary/5">
                                  <Icon name="edit" size={18} />
                               </button>
                               <button onClick={() => handleDeleteStatus(status.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded hover:bg-red-50">
                                  <Icon name="delete" size={18} />
                               </button>
                            </div>
                         </div>
                      )})}
                   </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50">
                   <Button fullWidth icon={<Icon name="add" />} onClick={() => setEditingStatus('new')}>
                      Criar Novo Status
                   </Button>
                </div>
            </div>
         </div>
      )}

      {/* --- MODAL 3: Create/Edit Status Form --- */}
      {isManageStatusOpen && editingStatus && (
         <div className="fixed inset-0 z-[110] flex justify-end">
            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" onClick={() => { setEditingStatus(null); setShowColorPicker(false); }}></div>
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
               <div className="flex items-center justify-between p-6 border-b border-gray-100">
                   <div className="flex items-center gap-3">
                      <button onClick={() => { setEditingStatus(null); setShowColorPicker(false); }} className="text-gray-500 hover:text-gray-900">
                         <Icon name="arrow_back" size={24} />
                      </button>
                      <h3 className="text-lg font-bold text-gray-900">
                         {editingStatus === 'new' ? 'Novo Status' : 'Editar Status'}
                      </h3>
                   </div>
               </div>

               <form onSubmit={handleSaveStatus} className="flex-1 flex flex-col">
                  <div className="flex-1 p-6 space-y-6">
                     <Input 
                        name="name"
                        label="Nome do Status" 
                        placeholder="Ex: Em Negociação" 
                        required 
                        defaultValue={editingStatus !== 'new' ? editingStatus.name : ''}
                     />
                     
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cor de Identificação</label>
                        <div className="grid grid-cols-6 gap-3">
                           {['bg-slate-500', 'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-teal-500'].map(c => (
                              <label key={c} className="cursor-pointer">
                                 <input 
                                    type="radio" 
                                    name="color" 
                                    value={c} 
                                    className="peer sr-only" 
                                    defaultChecked={editingStatus !== 'new' ? editingStatus.color === c : c === 'bg-slate-500'}
                                    onChange={() => setShowColorPicker(false)}
                                 />
                                 <div className={`h-10 w-10 rounded-full ${c} ring-2 ring-transparent peer-checked:ring-offset-2 peer-checked:ring-gray-400 hover:opacity-80 transition-all`}></div>
                              </label>
                           ))}
                           
                           {/* Custom Color Button */}
                           <label className="cursor-pointer relative">
                              <input 
                                 type="radio" 
                                 name="color" 
                                 value="custom" 
                                 className="peer sr-only"
                                 checked={showColorPicker || (editingStatus !== 'new' && isHex(editingStatus.color))}
                                 onChange={() => setShowColorPicker(true)}
                              />
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-500 via-green-500 to-blue-500 ring-2 ring-transparent peer-checked:ring-offset-2 peer-checked:ring-gray-400 hover:opacity-80 transition-all flex items-center justify-center">
                                 <Icon name="palette" className="text-white drop-shadow-md" size={18} />
                              </div>
                              
                              {showColorPicker && (
                                <input 
                                    type="color"
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                    value={customColor}
                                    onChange={(e) => setCustomColor(e.target.value)}
                                />
                              )}
                           </label>
                        </div>
                        
                        {(showColorPicker || (editingStatus !== 'new' && isHex(editingStatus.color))) && (
                            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 animate-in fade-in slide-in-from-top-1">
                                <div className="h-4 w-4 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: customColor }}></div>
                                <span>Cor personalizada selecionada: {customColor}</span>
                            </div>
                        )}
                     </div>

                     <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-gray-700">Descrição (Tooltip)</label>
                        <textarea 
                           name="description"
                           className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none h-32"
                           placeholder="Descreva o que significa este status..."
                           defaultValue={editingStatus !== 'new' ? editingStatus.description : ''}
                        ></textarea>
                     </div>
                  </div>

                  <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                     <Button type="submit" fullWidth>Salvar</Button>
                     <Button type="button" variant="secondary" onClick={() => { setEditingStatus(null); setShowColorPicker(false); }}>Cancelar</Button>
                  </div>
               </form>
            </div>
         </div>
      )}
    </div>
  );
};