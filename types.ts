export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN', // Company Admin
  SUPER_ADMIN = 'SUPER_ADMIN' // Platform Admin
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyName?: string;
  avatar?: string;
}

export interface Company {
  id: string;
  name: string;
  plan: 'Starter' | 'Professional' | 'Enterprise';
  status: 'Active' | 'Inactive' | 'Suspended';
  usersCount: number;
  usersLimit: number;
  modules: {
    crm: boolean;
    projects: boolean;
    finance: boolean;
    social: boolean;
    hr: boolean;
  };
}

export interface Lead {
  id: string;
  company: string;
  value: number;
  status: 'Novo' | 'Qualificacao' | 'Proposta' | 'Fechamento';
  daysInStage: number;
  tags?: string[];
  contact: string;
}
