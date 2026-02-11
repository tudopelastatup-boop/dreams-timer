import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Lead } from '../types';

interface Props {
  lead: Lead;
  onClick: () => void;
}

export const KanbanCard: React.FC<Props> = ({ lead, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow shrink-0 ${lead.priority ? 'border-l-4 border-l-primary ring-2 ring-primary/10' : ''}`}
    >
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
  );
};
