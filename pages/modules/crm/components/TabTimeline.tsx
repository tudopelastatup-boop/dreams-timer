import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Activity } from '../types';

interface Props {
  activities: Activity[];
}

export const TabTimeline: React.FC<Props> = ({ activities }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-6 pb-4">
        {activities.map((activity) => (
          <div key={activity.id} className="relative flex gap-4">
            <div className="absolute left-[19px] top-8 bottom-[-24px] w-px bg-gray-200 last:hidden"></div>
            <div className={`relative z-10 h-10 w-10 flex-shrink-0 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${activity.type === 'system' ? 'bg-gray-100 text-gray-500' : 'bg-blue-100 text-primary'}`}>
              {activity.type === 'comment' ? (
                <Icon name="chat_bubble" size={18} />
              ) : activity.type === 'status_change' ? (
                <Icon name="swap_horiz" size={18} />
              ) : (
                <Icon name="settings" size={18} />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-gray-900">{activity.user}</span>
                <span className="text-xs text-gray-400">{activity.date}</span>
              </div>
              <div className="bg-white p-3 rounded-lg rounded-tl-none border border-gray-200 shadow-sm text-sm text-gray-700">
                {activity.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-gray-200 bg-gray-50/50">
        <div className="relative">
          <textarea
            className="w-full rounded-xl border-gray-300 bg-white p-3 pr-12 text-sm focus:border-primary focus:ring-1 focus:ring-primary shadow-sm resize-none"
            placeholder="Escreva uma observação..."
            rows={2}
          ></textarea>
          <button className="absolute right-2 bottom-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
            <Icon name="send" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
