import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Responsible } from '../types';

interface Props {
  responsibles: Responsible[];
}

export const TabResponsibles: React.FC<Props> = ({ responsibles }) => {
  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 items-start">
        <Icon name="info" className="text-blue-500 mt-0.5" size={18} />
        <p className="text-xs text-blue-700">Estes são os colaboradores da sua empresa responsáveis por este lead. Eles receberão notificações sobre atualizações.</p>
      </div>

      <div className="space-y-2">
        {responsibles.map(user => (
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
  );
};
