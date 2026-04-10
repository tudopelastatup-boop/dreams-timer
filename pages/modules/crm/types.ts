// === FIELD CONFIGURATION SYSTEM ===

export type FieldType = 'text' | 'textarea' | 'select' | 'multi-select' | 'date' | 'radio';

export interface FieldOption {
  id: string;
  label: string;
}

export interface FieldDefinition {
  id: string;
  label: string;
  type: FieldType;
  options?: FieldOption[];
  placeholder?: string;
  icon?: string;
  isSystem?: boolean;
  visible: boolean;
  order: number;
}

// === LEAD ===

export interface Lead {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  statusId: string;
  priority?: boolean;
  timeAgo?: string;
  assignee: string;
  color: string;
  email: string;
  phone: string;

  // Extended fields (all optional)
  origemCliente?: string;
  dorCliente?: string;
  qualificacaoLead?: string[];
  perfilCliente?: string;
  dataCadastro?: string;
  profissao?: string;
  produtoOfertado?: string;
  produtoContratado?: string;

  // Dynamic custom fields
  customFields?: Record<string, string | string[]>;
}

// === STATUS ===

export interface Status {
  id: string;
  name: string;
  color: string;
  description: string;
}

// === SUPPORTING TYPES ===

export interface Activity {
  id: string;
  type: 'comment' | 'status_change' | 'system';
  user: string;
  avatar?: string;
  content: string;
  date: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'image' | 'doc';
  date: string;
}

export interface Responsible {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

export type LeadDetailTab = 'timeline' | 'responsibles' | 'attachments' | 'actions';

export interface FilterState {
  search: string;
  statusId: string;
  assignee: string;
}
