import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Status } from '../types';
import { getStatusStyles } from '../helpers';

interface Props {
  statuses: Status[];
  onClose: () => void;
  onEdit: (status: Status) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragEnter: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
}

export const ManageStatusModal: React.FC<Props> = ({
  statuses,
  onClose,
  onEdit,
  onDelete,
  onNew,
  onDragStart,
  onDragEnter,
  onDragEnd,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Gerenciar Status</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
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
                    <button onClick={() => onEdit(status)} className="p-1.5 text-gray-400 hover:text-primary rounded hover:bg-primary/5">
                      <Icon name="edit" size={18} />
                    </button>
                    <button onClick={() => onDelete(status.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded hover:bg-red-50">
                      <Icon name="delete" size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <Button fullWidth icon={<Icon name="add" />} onClick={onNew}>
            Criar Novo Status
          </Button>
        </div>
      </div>
    </div>
  );
};
