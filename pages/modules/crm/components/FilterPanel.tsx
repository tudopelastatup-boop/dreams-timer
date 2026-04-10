import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Input } from '../../../../components/Input';
import { Status, FilterState } from '../types';

interface Props {
  statuses: Status[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onClose: () => void;
}

export const FilterPanel: React.FC<Props> = ({ statuses, filters, setFilters, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Icon name="filter_list" size={24} className="text-primary" />
            <h3 className="text-lg font-bold text-gray-900">Filtros Avançados</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status do Lead</label>
            <select
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              value={filters.statusId}
              onChange={(e) => setFilters(prev => ({ ...prev, statusId: e.target.value }))}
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
              onChange={(e) => setFilters(prev => ({ ...prev, assignee: e.target.value }))}
            >
              <option value="">Todos os responsáveis</option>
              <option value="RM">Ricardo Mendes</option>
              <option value="AM">Amanda Silva</option>
              <option value="JS">João Souza</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Data de Criação</label>
            <Input type="date" className="mb-2" />
            <Input type="date" />
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
          <Button fullWidth onClick={onClose}>Aplicar Filtros</Button>
          <Button variant="secondary" onClick={() => {
            setFilters(prev => ({ search: prev.search, statusId: '', assignee: '' }));
            onClose();
          }}>Limpar</Button>
        </div>
      </div>
    </div>
  );
};
