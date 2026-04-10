import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Lead, Status, FieldDefinition, LeadDetailTab, Activity, Attachment, Responsible } from '../types';
import { isHex, getStatusStyles } from '../helpers';
import { LeadFormFields } from './LeadFormFields';
import { TabTimeline } from './TabTimeline';
import { TabResponsibles } from './TabResponsibles';
import { TabAttachments } from './TabAttachments';
import { TabActions } from './TabActions';

interface Props {
  leadForm: Partial<Lead>;
  setLeadForm: React.Dispatch<React.SetStateAction<Partial<Lead>>>;
  statuses: Status[];
  fieldDefinitions: FieldDefinition[];
  activeTab: LeadDetailTab;
  setActiveTab: (tab: LeadDetailTab) => void;
  activities: Activity[];
  attachments: Attachment[];
  responsibles: Responsible[];
  onSave: () => void;
  onClose: () => void;
}

export const LeadDetailModal: React.FC<Props> = ({
  leadForm,
  setLeadForm,
  statuses,
  fieldDefinitions,
  activeTab,
  setActiveTab,
  activities,
  attachments,
  responsibles,
  onSave,
  onClose,
}) => {
  const currentStatus = statuses.find(s => s.id === leadForm.statusId);

  const handleFieldChange = (fieldId: string, value: string | string[]) => {
    if (fieldId.startsWith('custom_')) {
      setLeadForm(prev => ({
        ...prev,
        customFields: { ...(prev.customFields || {}), [fieldId]: value },
      }));
    } else {
      setLeadForm(prev => ({ ...prev, [fieldId]: value }));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Icon name="person" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 leading-none mb-1">{leadForm.title}</h3>
              <p className="text-xs text-gray-500">Criado em {leadForm.dataCadastro || '—'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                className={`rounded-full py-1.5 pl-3 pr-8 text-xs font-bold uppercase tracking-wider text-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200 ${
                  currentStatus?.color.includes('blue') ? 'bg-blue-500' :
                  currentStatus?.color.includes('yellow') ? 'bg-yellow-500' :
                  currentStatus?.color.includes('purple') ? 'bg-purple-500' :
                  currentStatus?.color.includes('emerald') ? 'bg-emerald-500' :
                  isHex(currentStatus?.color || '') ? '' : 'bg-gray-500'
                }`}
                style={isHex(currentStatus?.color || '') ? { backgroundColor: currentStatus?.color } : {}}
                value={leadForm.statusId}
                onChange={(e) => setLeadForm(prev => ({ ...prev, statusId: e.target.value }))}
              >
                {statuses.map(s => (
                  <option key={s.id} value={s.id} className="text-gray-900 bg-white">{s.name}</option>
                ))}
              </select>
              <Icon name="expand_more" size={16} className="absolute right-2 top-1.5 text-white pointer-events-none" />
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
              <Icon name="close" size={24} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col bg-white">

          {/* Dynamic Form Fields */}
          <div className="overflow-y-auto max-h-[40vh] custom-scrollbar">
            <LeadFormFields
              fieldDefinitions={fieldDefinitions}
              leadForm={leadForm}
              onFieldChange={handleFieldChange}
            />
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-100 px-6 shrink-0">
            <button
              onClick={() => setActiveTab('timeline')}
              className={`mr-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'timeline' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              <Icon name="history" size={16} />
              Histórico
            </button>
            <button
              onClick={() => setActiveTab('responsibles')}
              className={`mr-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'responsibles' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              <Icon name="group" size={16} />
              Responsáveis
            </button>
            <button
              onClick={() => setActiveTab('attachments')}
              className={`mr-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'attachments' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              <Icon name="attach_file" size={16} />
              Anexos
              <span className="bg-gray-100 text-gray-600 py-0.5 px-1.5 rounded-full text-[10px]">{attachments.length}</span>
            </button>
            <button
              onClick={() => setActiveTab('actions')}
              className={`py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'actions' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              <Icon name="bolt" size={16} />
              Ações
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/50 p-6">
            {activeTab === 'timeline' && <TabTimeline activities={activities} />}
            {activeTab === 'responsibles' && <TabResponsibles responsibles={responsibles} />}
            {activeTab === 'attachments' && <TabAttachments attachments={attachments} />}
            {activeTab === 'actions' && <TabActions lead={leadForm} />}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-white shrink-0">
          <div className="flex gap-3">
            <Button fullWidth onClick={onSave}>Salvar</Button>
            <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
