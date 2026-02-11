import { Lead, Status, Activity, Attachment, Responsible, FieldDefinition } from './types';

// === DEFAULT FIELD DEFINITIONS ===

export const defaultFieldDefinitions: FieldDefinition[] = [
  {
    id: 'title',
    label: 'Nome do Lead / Empresa',
    type: 'text',
    placeholder: 'Nome do cliente',
    icon: 'person',
    isSystem: true,
    visible: true,
    order: 0,
  },
  {
    id: 'phone',
    label: 'Telefone / Contato',
    type: 'text',
    placeholder: '(00) 00000-0000',
    icon: 'call',
    isSystem: true,
    visible: true,
    order: 1,
  },
  {
    id: 'email',
    label: 'Email',
    type: 'text',
    placeholder: 'email@empresa.com',
    icon: 'mail',
    isSystem: true,
    visible: true,
    order: 2,
  },
  {
    id: 'subtitle',
    label: 'Descrição',
    type: 'textarea',
    placeholder: 'Adicione detalhes sobre a negociação...',
    isSystem: true,
    visible: true,
    order: 3,
  },
  {
    id: 'origemCliente',
    label: 'Origem do Cliente',
    type: 'select',
    options: [
      { id: 'inbound', label: 'In Bound' },
      { id: 'outbound', label: 'OutBound' },
      { id: 'indicacao', label: 'Indicação' },
      { id: 'parceiros', label: 'Parceiros' },
      { id: 'eventos', label: 'Eventos' },
      { id: 'cliente_interno', label: 'Cliente interno' },
      { id: 'recomendacao', label: 'Recomendação' },
    ],
    icon: 'location_on',
    isSystem: false,
    visible: true,
    order: 4,
  },
  {
    id: 'dorCliente',
    label: 'Qual a dor do Cliente',
    type: 'textarea',
    placeholder: 'Descreva a principal dor ou necessidade do cliente...',
    icon: 'psychology',
    isSystem: false,
    visible: true,
    order: 5,
  },
  {
    id: 'qualificacaoLead',
    label: 'Qualificação do Lead',
    type: 'multi-select',
    options: [
      { id: 'decisor', label: 'Decisor' },
      { id: 'influenciador', label: 'Influenciador' },
      { id: 'operacional', label: 'Operacional' },
      { id: 'financeiro', label: 'Financeiro' },
      { id: 'outros', label: 'Outros' },
    ],
    icon: 'verified',
    isSystem: false,
    visible: true,
    order: 6,
  },
  {
    id: 'perfilCliente',
    label: 'Perfil do Cliente',
    type: 'radio',
    options: [
      { id: 'b2b', label: 'B2B' },
      { id: 'b2c', label: 'B2C' },
    ],
    icon: 'badge',
    isSystem: false,
    visible: true,
    order: 7,
  },
  {
    id: 'dataCadastro',
    label: 'Data de cadastro',
    type: 'date',
    icon: 'calendar_today',
    isSystem: true,
    visible: true,
    order: 8,
  },
  {
    id: 'profissao',
    label: 'Profissão',
    type: 'text',
    placeholder: 'Ex: Engenheiro, Advogado...',
    icon: 'work',
    isSystem: false,
    visible: true,
    order: 9,
  },
  {
    id: 'produtoOfertado',
    label: 'Produto Ofertado',
    type: 'text',
    placeholder: 'Produto ou serviço oferecido',
    icon: 'inventory_2',
    isSystem: false,
    visible: true,
    order: 10,
  },
  {
    id: 'produtoContratado',
    label: 'Produto Contratado',
    type: 'text',
    placeholder: 'Produto ou serviço contratado',
    icon: 'shopping_cart',
    isSystem: false,
    visible: true,
    order: 11,
  },
];

// === MOCK DATA ===

const leadNames = ['Tech Solutions', 'Padaria Central', 'Global Logistics', 'BlueSoft', 'StartUp One', 'Mercado Livre', 'Alpha Construções', 'Beta Farmácia', 'Delta Consultoria', 'Omega Varejo'];
const assignees = ['RM', 'AM', 'JS', 'CP', 'TR'];
const assigneeColors = ['bg-indigo-100 text-indigo-600', 'bg-green-100 text-green-600', 'bg-blue-100 text-blue-600', 'bg-orange-100 text-orange-600', 'bg-purple-100 text-purple-600'];
const statusIds = ['1', '2', '3', '4'];
const origens = ['inbound', 'outbound', 'indicacao', 'parceiros', 'eventos', 'cliente_interno', 'recomendacao'];
const qualificacoes = ['decisor', 'influenciador', 'operacional', 'financeiro', 'outros'];
const perfis = ['b2b', 'b2c'];

export const generateMockLeads = (count: number): Lead[] => {
  const leads: Lead[] = [];

  for (let i = 0; i < count; i++) {
    const nameIdx = Math.floor(Math.random() * leadNames.length);
    const assigneeIdx = Math.floor(Math.random() * assignees.length);
    const statusId = statusIds[Math.floor(Math.random() * statusIds.length)];

    const lead: Lead = {
      id: `mock-${i}`,
      title: `${leadNames[nameIdx]} ${i + 1}`,
      subtitle: `Descrição detalhada do lead ${i + 1} para testes de paginação e filtros.`,
      value: `R$ ${(Math.random() * 10000).toFixed(2).replace('.', ',')}`,
      statusId,
      priority: Math.random() > 0.8,
      timeAgo: `Há ${Math.floor(Math.random() * 10)}d`,
      assignee: assignees[assigneeIdx],
      color: assigneeColors[assigneeIdx],
      email: `contato${i}@empresa.com`,
      phone: `(11) 9${Math.floor(Math.random() * 90000)}-${Math.floor(Math.random() * 9000)}`,
      origemCliente: Math.random() > 0.4 ? origens[Math.floor(Math.random() * origens.length)] : undefined,
      dorCliente: Math.random() > 0.6 ? 'Precisa otimizar processos internos e reduzir custos operacionais.' : undefined,
      qualificacaoLead: Math.random() > 0.5 ? [qualificacoes[Math.floor(Math.random() * qualificacoes.length)]] : undefined,
      perfilCliente: Math.random() > 0.3 ? perfis[Math.floor(Math.random() * perfis.length)] : undefined,
      dataCadastro: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      profissao: Math.random() > 0.5 ? ['Empresário', 'Gerente', 'Diretor', 'Engenheiro'][Math.floor(Math.random() * 4)] : undefined,
      produtoOfertado: Math.random() > 0.5 ? ['Plano Starter', 'Plano Pro', 'Plano Enterprise'][Math.floor(Math.random() * 3)] : undefined,
      produtoContratado: Math.random() > 0.7 ? ['Plano Starter', 'Plano Pro'][Math.floor(Math.random() * 2)] : undefined,
    };

    leads.push(lead);
  }
  return leads;
};

export const initialStatuses: Status[] = [
  { id: '1', name: 'Novo', color: 'bg-blue-500', description: 'Leads que acabaram de entrar e ainda não foram contactados.' },
  { id: '2', name: 'Em Contato', color: 'bg-yellow-500', description: 'Primeiro contato realizado, aguardando resposta ou agendamento.' },
  { id: '3', name: 'Proposta', color: 'bg-purple-500', description: 'Proposta comercial enviada, em negociação de valores.' },
  { id: '4', name: 'Fechado', color: 'bg-emerald-500', description: 'Contrato assinado e venda realizada com sucesso.' },
];

export const mockActivities: Activity[] = [
  { id: '1', type: 'comment', user: 'Ricardo Mendes', content: 'Cliente solicitou reunião para apresentar a proposta técnica.', date: 'Hoje, 14:30' },
  { id: '2', type: 'status_change', user: 'Sistema', content: 'Alterou o status de "Novo" para "Em Contato"', date: 'Ontem, 09:15' },
  { id: '3', type: 'system', user: 'Sistema', content: 'Lead criado via Formulário Web', date: '12/05/2023' },
];

export const mockAttachments: Attachment[] = [
  { id: '1', name: 'proposta_comercial_v1.pdf', size: '2.4 MB', type: 'pdf', date: '12/05/2023' },
  { id: '2', name: 'briefing_inicial.docx', size: '500 KB', type: 'doc', date: '12/05/2023' },
];

export const mockResponsibles: Responsible[] = [
  { id: 1, name: 'Ricardo Mendes', role: 'Vendedor', avatar: 'https://i.pravatar.cc/150?u=rm' },
  { id: 2, name: 'Amanda Silva', role: 'Gerente', avatar: 'https://i.pravatar.cc/150?u=am' },
];
