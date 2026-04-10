import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Attachment } from '../types';

interface Props {
  attachments: Attachment[];
}

export const TabAttachments: React.FC<Props> = ({ attachments }) => {
  return (
    <div className="space-y-4">
      <button className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 hover:border-primary hover:text-primary hover:bg-blue-50/50 transition-all group">
        <div className="p-3 bg-gray-100 rounded-full mb-2 group-hover:bg-white group-hover:shadow-sm transition-all">
          <Icon name="cloud_upload" size={24} />
        </div>
        <span className="text-sm font-medium">Clique para adicionar arquivos</span>
        <span className="text-xs opacity-70 mt-1">PDF, Imagens ou DOCX (Max 5MB)</span>
      </button>

      <div className="space-y-3">
        {attachments.map(file => (
          <div key={file.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${file.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                <Icon name={file.type === 'pdf' ? 'picture_as_pdf' : 'description'} size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">{file.size} • {file.date}</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                <Icon name="download" size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <Icon name="delete" size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
