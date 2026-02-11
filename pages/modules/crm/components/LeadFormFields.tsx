import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Input } from '../../../../components/Input';
import { FieldDefinition, Lead } from '../types';

interface Props {
  fieldDefinitions: FieldDefinition[];
  leadForm: Partial<Lead>;
  onFieldChange: (fieldId: string, value: string | string[]) => void;
}

export const LeadFormFields: React.FC<Props> = ({ fieldDefinitions, leadForm, onFieldChange }) => {
  const visibleFields = fieldDefinitions
    .filter(f => f.visible)
    .sort((a, b) => a.order - b.order);

  const getFieldValue = (fieldId: string): string | string[] | undefined => {
    // Check direct lead properties first, then customFields
    const direct = (leadForm as Record<string, unknown>)[fieldId];
    if (direct !== undefined) return direct as string | string[];
    return leadForm.customFields?.[fieldId] as string | string[] | undefined;
  };

  return (
    <div className="p-6 space-y-4 border-b border-gray-100">
      {visibleFields.map(field => {
        const value = getFieldValue(field.id);

        switch (field.type) {
          case 'text':
            return (
              <Input
                key={field.id}
                label={field.label}
                startIcon={field.icon}
                value={(value as string) || ''}
                onChange={(e) => onFieldChange(field.id, e.target.value)}
                placeholder={field.placeholder}
              />
            );

          case 'textarea':
            return (
              <div key={field.id} className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.icon && <Icon name={field.icon} size={14} className="inline mr-1 text-gray-400" />}
                  {field.label}
                </label>
                <textarea
                  className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-20 placeholder-gray-400"
                  placeholder={field.placeholder}
                  value={(value as string) || ''}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                />
              </div>
            );

          case 'select':
            return (
              <div key={field.id} className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.icon && <Icon name={field.icon} size={14} className="inline mr-1 text-gray-400" />}
                  {field.label}
                </label>
                <select
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={(value as string) || ''}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                >
                  <option value="">Selecione...</option>
                  {field.options?.map(opt => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>
            );

          case 'multi-select':
            return (
              <div key={field.id} className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.icon && <Icon name={field.icon} size={14} className="inline mr-1 text-gray-400" />}
                  {field.label}
                </label>
                <div className="flex flex-wrap gap-2">
                  {field.options?.map(opt => {
                    const selected = Array.isArray(value) && value.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          const current = Array.isArray(value) ? value : [];
                          const next = selected
                            ? current.filter(v => v !== opt.id)
                            : [...current, opt.id];
                          onFieldChange(field.id, next);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          selected
                            ? 'bg-primary/10 border-primary/30 text-primary'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {selected && <Icon name="check" size={12} className="inline mr-1" />}
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );

          case 'radio':
            return (
              <div key={field.id} className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.icon && <Icon name={field.icon} size={14} className="inline mr-1 text-gray-400" />}
                  {field.label}
                </label>
                <div className="flex gap-3">
                  {field.options?.map(opt => {
                    const selected = value === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onFieldChange(field.id, opt.id)}
                        className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all text-center ${
                          selected
                            ? 'bg-primary/10 border-primary/30 text-primary ring-1 ring-primary/20'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );

          case 'date':
            return (
              <div key={field.id} className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.icon && <Icon name={field.icon} size={14} className="inline mr-1 text-gray-400" />}
                  {field.label}
                </label>
                <input
                  type="date"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={(value as string) || ''}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                />
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
