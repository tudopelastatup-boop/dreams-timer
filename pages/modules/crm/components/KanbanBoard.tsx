import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Lead, Status } from '../types';
import { getStatusStyles } from '../helpers';
import { KanbanCard } from './KanbanCard';

interface Props {
  statuses: Status[];
  getLeadsByStatus: (statusId: string) => Lead[];
  columnMenuOpen: string | null;
  setColumnMenuOpen: (id: string | null) => void;
  onEditStatus: (status: Status) => void;
  onDeleteStatus: (id: string) => void;
  onSelectLead: (lead: Lead) => void;
}

export const KanbanBoard: React.FC<Props> = ({
  statuses,
  getLeadsByStatus,
  columnMenuOpen,
  setColumnMenuOpen,
  onEditStatus,
  onDeleteStatus,
  onSelectLead,
}) => {
  return (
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
                          onClick={() => onEditStatus(status)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Icon name="edit" size={16} /> Editar
                        </button>
                        <button
                          onClick={() => onDeleteStatus(status.id)}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Icon name="delete" size={16} /> Excluir
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Column Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar px-1 pb-2">
                  <div className="flex flex-col gap-3">
                    {statusLeads.length === 0 ? (
                      <div className="border-2 border-dashed border-gray-200 rounded-xl h-24 flex items-center justify-center">
                        <span className="text-xs text-gray-400">Arraste um card aqui</span>
                      </div>
                    ) : (
                      statusLeads.map(lead => (
                        <KanbanCard key={lead.id} lead={lead} onClick={() => onSelectLead(lead)} />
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
  );
};
