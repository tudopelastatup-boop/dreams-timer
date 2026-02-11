import React, { useState, useRef } from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Input } from '../../../../components/Input';
import { FieldDefinition, FieldOption, FieldType } from '../types';
import { FieldOptionEditor } from './FieldOptionEditor';
import { IconPicker } from './IconPicker';

interface Props {
  fieldDefinitions: FieldDefinition[];
  onToggleVisibility: (fieldId: string) => void;
  onReorderFields: (fromIndex: number, toIndex: number) => void;
  onUpdateField: (fieldId: string, updates: Partial<FieldDefinition>) => void;
  onAddOption: (fieldId: string, option: FieldOption) => void;
  onRemoveOption: (fieldId: string, optionId: string) => void;
  onDeleteField: (fieldId: string) => void;
  onAddField: (field: FieldDefinition) => void;
  onClose: () => void;
}

const fieldTypeIcons: Record<string, string> = {
  'text': 'text_fields',
  'textarea': 'notes',
  'select': 'list',
  'multi-select': 'checklist',
  'date': 'calendar_today',
  'radio': 'radio_button_checked',
};

const fieldTypeLabels: Record<string, string> = {
  'text': 'Texto',
  'textarea': 'Texto longo',
  'select': 'Seleção única',
  'multi-select': 'Seleção múltipla',
  'date': 'Data',
  'radio': 'Opção única',
};

const fieldTypeOptions: { value: FieldType; label: string; description: string }[] = [
  { value: 'text', label: 'Texto', description: 'Campo de texto simples' },
  { value: 'textarea', label: 'Texto longo', description: 'Área de texto maior' },
  { value: 'select', label: 'Seleção única', description: 'Dropdown com opções' },
  { value: 'multi-select', label: 'Seleção múltipla', description: 'Tags selecionáveis' },
  { value: 'date', label: 'Data', description: 'Seletor de data' },
  { value: 'radio', label: 'Opção única', description: 'Botões de escolha' },
];

const hasOptions = (type: FieldType) => ['select', 'multi-select', 'radio'].includes(type);

export const ManageFieldsModal: React.FC<Props> = ({
  fieldDefinitions,
  onToggleVisibility,
  onReorderFields,
  onUpdateField,
  onAddOption,
  onRemoveOption,
  onDeleteField,
  onAddField,
  onClose,
}) => {
  const [editingField, setEditingField] = useState<FieldDefinition | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState<FieldType>('text');
  const [newFieldIcon, setNewFieldIcon] = useState('text_fields');
  const [newFieldOptions, setNewFieldOptions] = useState<string[]>([]);
  const [newOptionInput, setNewOptionInput] = useState('');

  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const visibleFields = fieldDefinitions.filter(f => f.visible).sort((a, b) => a.order - b.order);
  const hiddenFields = fieldDefinitions.filter(f => !f.visible);

  const handleDragStart = (_e: React.DragEvent, index: number) => {
    dragItem.current = index;
  };

  const handleDragEnter = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    dragOverItem.current = index;
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      onReorderFields(dragItem.current, dragOverItem.current);
      dragItem.current = dragOverItem.current;
    }
  };

  const handleDragEnd = () => {
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const handleDeleteField = (fieldId: string) => {
    if (confirm('Tem certeza que deseja remover este campo? Os dados preenchidos serão perdidos.')) {
      onDeleteField(fieldId);
    }
  };

  const handleAddNewOption = () => {
    if (!newOptionInput.trim()) return;
    setNewFieldOptions(prev => [...prev, newOptionInput.trim()]);
    setNewOptionInput('');
  };

  const handleRemoveNewOption = (index: number) => {
    setNewFieldOptions(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreateField = () => {
    if (!newFieldName.trim()) return;

    const id = 'custom_' + newFieldName.trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') + '_' + Date.now();

    const field: FieldDefinition = {
      id,
      label: newFieldName.trim(),
      type: newFieldType,
      icon: newFieldIcon,
      isSystem: false,
      visible: true,
      order: fieldDefinitions.length,
      ...(hasOptions(newFieldType) && {
        options: newFieldOptions.map((label, i) => ({
          id: label.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') + '_' + i,
          label,
        })),
      }),
    };

    onAddField(field);
    resetCreateForm();
  };

  const resetCreateForm = () => {
    setIsCreating(false);
    setNewFieldName('');
    setNewFieldType('text');
    setNewFieldIcon('text_fields');
    setNewFieldOptions([]);
    setNewOptionInput('');
  };

  // Sub-panel: editing field options
  if (editingField) {
    const currentField = fieldDefinitions.find(f => f.id === editingField.id);
    if (currentField) {
      return (
        <FieldOptionEditor
          field={currentField}
          onUpdateField={onUpdateField}
          onAddOption={onAddOption}
          onRemoveOption={onRemoveOption}
          onBack={() => setEditingField(null)}
        />
      );
    }
  }

  // Sub-panel: creating new field
  if (isCreating) {
    return (
      <div className="fixed inset-0 z-[110] flex justify-end">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" onClick={resetCreateForm}></div>
        <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button onClick={resetCreateForm} className="text-gray-500 hover:text-gray-900">
                <Icon name="arrow_back" size={24} />
              </button>
              <h3 className="text-lg font-bold text-gray-900">Novo Campo</h3>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
            {/* Field Name */}
            <Input
              label="Nome do Campo"
              placeholder="Ex: Segmento de Mercado"
              value={newFieldName}
              onChange={(e) => setNewFieldName(e.target.value)}
            />

            {/* Icon Picker */}
            <IconPicker selectedIcon={newFieldIcon} onSelect={setNewFieldIcon} />

            {/* Field Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo do Campo</label>
              <div className="space-y-2">
                {fieldTypeOptions.map(opt => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      newFieldType === opt.value
                        ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fieldType"
                      value={opt.value}
                      checked={newFieldType === opt.value}
                      onChange={() => { setNewFieldType(opt.value); setNewFieldOptions([]); }}
                      className="sr-only"
                    />
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                      newFieldType === opt.value ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <Icon name={fieldTypeIcons[opt.value]} size={18} />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${newFieldType === opt.value ? 'text-primary' : 'text-gray-900'}`}>{opt.label}</p>
                      <p className="text-xs text-gray-500">{opt.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Options (for select/multi-select/radio) */}
            {hasOptions(newFieldType) && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Opções
                  <span className="text-xs text-gray-400 font-normal ml-1">(adicione pelo menos uma)</span>
                </label>

                {newFieldOptions.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {newFieldOptions.map((opt, index) => (
                      <div key={index} className="flex items-center gap-2 p-2.5 rounded-lg border border-gray-200 bg-white">
                        <span className="flex-1 text-sm text-gray-700">{opt}</span>
                        <button
                          onClick={() => handleRemoveNewOption(index)}
                          className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50"
                        >
                          <Icon name="close" size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="Nova opção..."
                    value={newOptionInput}
                    onChange={(e) => setNewOptionInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddNewOption(); } }}
                  />
                  <Button size="sm" onClick={handleAddNewOption} disabled={!newOptionInput.trim()}>
                    <Icon name="add" size={18} />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
            <Button
              fullWidth
              onClick={handleCreateField}
              disabled={!newFieldName.trim() || (hasOptions(newFieldType) && newFieldOptions.length === 0)}
            >
              Criar Campo
            </Button>
            <Button variant="secondary" onClick={resetCreateForm}>Cancelar</Button>
          </div>
        </div>
      </div>
    );
  }

  // Main panel: field list
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Icon name="tune" size={24} className="text-primary" />
            <h3 className="text-lg font-bold text-gray-900">Gerenciar Campos</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
          <p className="text-xs text-gray-500 mb-3 px-1">
            Arraste para reordenar. Use o toggle para mostrar/ocultar campos no formulário do lead.
          </p>

          {/* Visible Fields */}
          <div className="space-y-2">
            {visibleFields.map((field, index) => (
              <div
                key={field.id}
                className="group flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-white hover:shadow-sm hover:border-gray-300 transition-all cursor-move"
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={(e) => handleDragEnter(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => e.preventDefault()}
              >
                <div className="text-gray-300 hover:text-gray-500 shrink-0">
                  <Icon name="drag_indicator" size={20} />
                </div>

                <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                  <Icon name={field.icon || fieldTypeIcons[field.type] || 'text_fields'} size={16} className="text-gray-500" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{field.label}</p>
                  <p className="text-[10px] text-gray-400">{fieldTypeLabels[field.type]}{field.options ? ` (${field.options.length} opções)` : ''}</p>
                </div>

                {field.isSystem && (
                  <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded shrink-0">Sistema</span>
                )}

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => onToggleVisibility(field.id)}
                    className="p-1 text-green-500 hover:bg-green-50 rounded transition-colors"
                    title="Ocultar campo"
                  >
                    <Icon name="visibility" size={18} />
                  </button>

                  {(field.options || !field.isSystem) && (
                    <button
                      onClick={() => setEditingField(field)}
                      className="p-1 text-gray-400 hover:text-primary rounded hover:bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Icon name="edit" size={18} />
                    </button>
                  )}

                  {!field.isSystem && (
                    <button
                      onClick={() => handleDeleteField(field.id)}
                      className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Icon name="delete" size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Hidden Fields */}
          {hiddenFields.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-1">Campos Ocultos</p>
              <div className="space-y-2">
                {hiddenFields.map((field) => (
                  <div
                    key={field.id}
                    className="group flex items-center gap-3 p-3 rounded-lg border border-dashed border-gray-200 bg-gray-50/50 transition-all"
                  >
                    <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 opacity-50">
                      <Icon name={field.icon || fieldTypeIcons[field.type] || 'text_fields'} size={16} className="text-gray-400" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-500 truncate">{field.label}</p>
                      <p className="text-[10px] text-gray-400">{fieldTypeLabels[field.type]}</p>
                    </div>

                    <button
                      onClick={() => onToggleVisibility(field.id)}
                      className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                      title="Mostrar campo"
                    >
                      <Icon name="visibility_off" size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <Button fullWidth icon={<Icon name="add" size={20} />} onClick={() => setIsCreating(true)}>
            Criar Novo Campo
          </Button>
        </div>
      </div>
    </div>
  );
};
