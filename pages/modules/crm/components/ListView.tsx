import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Lead, Status } from '../types';
import { getStatusStyles } from '../helpers';

interface Props {
  leads: Lead[];
  statuses: Status[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalFiltered: number;
  onPageChange: (page: number) => void;
  onSelectLead: (lead: Lead) => void;
}

export const ListView: React.FC<Props> = ({
  leads,
  statuses,
  currentPage,
  totalPages,
  itemsPerPage,
  totalFiltered,
  onPageChange,
  onSelectLead,
}) => {
  return (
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
            {leads.map((lead) => {
              const status = statuses.find(s => s.id === lead.statusId);
              const styles = status ? getStatusStyles(status.color) : null;
              return (
                <tr key={lead.id} onClick={() => onSelectLead(lead)} className="hover:bg-gray-50 transition-colors cursor-pointer">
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

      {/* Pagination Footer */}
      <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="hidden sm:block">
          <span className="text-sm text-gray-700">
            Mostrando <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> a <span className="font-medium">{Math.min(currentPage * itemsPerPage, totalFiltered)}</span> de <span className="font-medium">{totalFiltered}</span> resultados
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Próximo
          </Button>
        </div>
      </div>
    </div>
  );
};
