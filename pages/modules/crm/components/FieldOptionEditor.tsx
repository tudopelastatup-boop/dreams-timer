import React, { useState } from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Input } from '../../../../components/Input';
import { FieldDefinition, FieldOption } from '../types';
import { IconPicker } from './IconPicker';

interface Props {
  field: FieldDefinition;
  onUpdateField: (fieldId: string, updates: Partial<FieldDefinition>) => void;
  onAddOption: (fieldId: string, option: FieldOption) => void;
  onRemoveOption: (fieldId: string, optionId: string) => void;
  onBack: () => void;
}

export const FieldOptionEditor: React.FC<Props> = ({
  field,
  onUpdateField,
  onAddOption,
  onRemoveOption,
  onBack,
}) => {
  const [fieldLabel, setFieldLabel] = useState(field.label);
  const [fieldIcon, setFieldIcon] = useState(field.icon || 'text_fields');
  const [newOptionLabel, setNewOptionLabel] = useState('');
  const [editingOptionId, setEditingOptionId] = useState<string | null>(null);
  const [editingOptionLabel, setEditingOptionLabel] = useState('');

  const handleSave = () => {
    const updates: Partial<FieldDefinition> = {};
    if (fieldLabel.trim() && fieldLabel !== field.label) {
      updates.label = fieldLabel.trim();
    }
    if (fieldIcon !== field.icon) {
      updates.icon = fieldIcon;
    }
    if (Object.keys(updates).length > 0) {
      onUpdateField(field.id, updates);
    }
    onBack();
  };

  const handleAddOption = () => {
    if (!newOptionLabel.trim()) return;
    const id = newOptionLabel.trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') + '_' + Date.now();
    onAddOption(field.id, { id, label: newOptionLabel.trim() });
    setNewOptionLabel('');
  };

  const handleSaveOptionLabel = (optionId: string) => {
    if (!editingOptionLabel.trim()) return;
    const updatedOptions = field.options?.map(o =>
      o.id === optionId ? { ...o, label: editingOptionLabel.trim() } : o
    );
    onUpdateField(field.id, { options: updatedOptions });
    setEditingOptionId(null);
    setEditingOptionLabel('');
  };

  const fieldTypeLabels: Record<string, string> = {
    'text': 'Texto',
    'textarea': 'Texto longo',
    'select': 'Seleção única',
    'multi-select': 'Seleção múltipla',
    'date': 'Data',
    'radio': 'Opção única',
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" onClick={onBack}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-gray-500 hover:text-gray-900">
              <Icon name="arrow_back" size={24} />
            </button>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Editar Campo</h3>
              <p className="text-xs text-gray-500">{fieldTypeLabels[field.type] || field.type}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          {/* Field Label */}
          <Input
            label="Nome do Campo"
            value={fieldLabel}
            onChange={(e) => setFieldLabel(e.target.value)}
            placeholder="Nome do campo"
          />

          {/* Icon Picker */}
          <IconPicker selectedIcon={fieldIcon} onSelect={setFieldIcon} />

          {/* Options (only for select, multi-select, radio) */}
          {field.options && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Opções</label>
              <div className="space-y-2">
                {field.options.map((opt) => (
                  <div key={opt.id} className="group flex items-center gap-2 p-2.5 rounded-lg border border-gray-200 bg-white hover:border-gray-300 transition-all">
                    {editingOptionId === opt.id ? (
                      <>
                        <input
                          type="text"
                          className="flex-1 text-sm border-none outline-none bg-transparent text-gray-900"
                          value={editingOptionLabel}
                          onChange={(e) => setEditingOptionLabel(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveOptionLabel(opt.id);
                            if (e.key === 'Escape') { setEditingOptionId(null); setEditingOptionLabel(''); }
                          }}
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveOptionLabel(opt.id)}
                          className="p-1 text-green-600 hover:bg-green-50 rounded"
                        >
                          <Icon name="check" size={16} />
                        </button>
                        <button
                          onClick={() => { setEditingOptionId(null); setEditingOptionLabel(''); }}
                          className="p-1 text-gray-400 hover:bg-gray-50 rounded"
                        >
                          <Icon name="close" size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="flex-1 text-sm text-gray-700">{opt.label}</span>
                        <button
                          onClick={() => { setEditingOptionId(opt.id); setEditingOptionLabel(opt.label); }}
                          className="p-1 text-gray-400 hover:text-primary rounded hover:bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Icon name="edit" size={16} />
                        </button>
                        <button
                          onClick={() => onRemoveOption(field.id, opt.id)}
                          className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Icon name="delete" size={16} />
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Add new option */}
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Nova opção..."
                  value={newOptionLabel}
                  onChange={(e) => setNewOptionLabel(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAddOption(); }}
                />
                <Button size="sm" onClick={handleAddOption} disabled={!newOptionLabel.trim()}>
                  <Icon name="add" size={18} />
                </Button>
              </div>
            </div>
          )}

          {/* Info for fields without options */}
          {!field.options && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex gap-3 items-start">
              <Icon name="info" className="text-gray-400 mt-0.5" size={18} />
              <p className="text-xs text-gray-500">Este tipo de campo ({fieldTypeLabels[field.type]}) não possui opções configuráveis. Você pode editar apenas o nome do campo.</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
          <Button fullWidth onClick={handleSave}>Salvar</Button>
          <Button variant="secondary" onClick={onBack}>Cancelar</Button>
        </div>
      </div>
    </div>
  );
};
