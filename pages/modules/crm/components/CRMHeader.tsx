import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { FilterState } from '../types';

interface Props {
  isListView: boolean;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  isFilterActive: boolean;
  onOpenFilters: () => void;
  onOpenManageStatus: () => void;
  onOpenManageFields: () => void;
  onNewLead: () => void;
}

export const CRMHeader: React.FC<Props> = ({
  isListView,
  filters,
  setFilters,
  isFilterActive,
  onOpenFilters,
  onOpenManageStatus,
  onOpenManageFields,
  onNewLead,
}) => {
  return (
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

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Quick Search */}
        <div className="relative flex-1 sm:flex-initial">
          <Icon name="search" size={20} className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar lead..."
            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-white text-gray-900 shadow-sm"
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 sm:pb-0">
          {/* Filtros */}
          <button
            onClick={onOpenFilters}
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

          {/* Status - agora visível em AMBAS as views */}
          <button
            onClick={onOpenManageStatus}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap shadow-sm"
          >
            <Icon name="settings" size={20} />
            Status
          </button>

          {/* Gerenciar Campos - NOVO */}
          <button
            onClick={onOpenManageFields}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap shadow-sm"
          >
            <Icon name="tune" size={20} />
            Campos
          </button>

          <Button onClick={onNewLead} icon={<Icon name="add" size={20} />} className="whitespace-nowrap shadow-sm">Novo Lead</Button>
        </div>
      </div>
    </div>
  );
};
