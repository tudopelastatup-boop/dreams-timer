import React from 'react';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { Input } from '../../../../components/Input';
import { Status } from '../types';
import { isHex } from '../helpers';

interface Props {
  editingStatus: Status | 'new';
  customColor: string;
  setCustomColor: (color: string) => void;
  showColorPicker: boolean;
  setShowColorPicker: (show: boolean) => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

export const StatusForm: React.FC<Props> = ({
  editingStatus,
  customColor,
  setCustomColor,
  showColorPicker,
  setShowColorPicker,
  onSave,
  onClose,
}) => {
  const handleClose = () => {
    setShowColorPicker(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" onClick={handleClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button onClick={handleClose} className="text-gray-500 hover:text-gray-900">
              <Icon name="arrow_back" size={24} />
            </button>
            <h3 className="text-lg font-bold text-gray-900">
              {editingStatus === 'new' ? 'Novo Status' : 'Editar Status'}
            </h3>
          </div>
        </div>

        <form onSubmit={onSave} className="flex-1 flex flex-col">
          <div className="flex-1 p-6 space-y-6">
            <Input
              name="name"
              label="Nome do Status"
              placeholder="Ex: Em Negociação"
              required
              defaultValue={editingStatus !== 'new' ? editingStatus.name : ''}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cor de Identificação</label>
              <div className="grid grid-cols-6 gap-3">
                {['bg-slate-500', 'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-teal-500'].map(c => (
                  <label key={c} className="cursor-pointer">
                    <input
                      type="radio"
                      name="color"
                      value={c}
                      className="peer sr-only"
                      defaultChecked={editingStatus !== 'new' ? editingStatus.color === c : c === 'bg-slate-500'}
                      onChange={() => setShowColorPicker(false)}
                    />
                    <div className={`h-10 w-10 rounded-full ${c} ring-2 ring-transparent peer-checked:ring-offset-2 peer-checked:ring-gray-400 hover:opacity-80 transition-all`}></div>
                  </label>
                ))}

                <label className="cursor-pointer relative">
                  <input
                    type="radio"
                    name="color"
                    value="custom"
                    className="peer sr-only"
                    checked={showColorPicker || (editingStatus !== 'new' && isHex(editingStatus.color))}
                    onChange={() => setShowColorPicker(true)}
                  />
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-500 via-green-500 to-blue-500 ring-2 ring-transparent peer-checked:ring-offset-2 peer-checked:ring-gray-400 hover:opacity-80 transition-all flex items-center justify-center">
                    <Icon name="palette" className="text-white drop-shadow-md" size={18} />
                  </div>

                  {showColorPicker && (
                    <input
                      type="color"
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      value={customColor}
                      onChange={(e) => setCustomColor(e.target.value)}
                    />
                  )}
                </label>
              </div>

              {(showColorPicker || (editingStatus !== 'new' && isHex(editingStatus.color))) && (
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 animate-in fade-in slide-in-from-top-1">
                  <div className="h-4 w-4 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: customColor }}></div>
                  <span>Cor personalizada selecionada: {customColor}</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Descrição (Tooltip)</label>
              <textarea
                name="description"
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none h-32"
                placeholder="Descreva o que significa este status..."
                defaultValue={editingStatus !== 'new' ? editingStatus.description : ''}
              ></textarea>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
            <Button type="submit" fullWidth>Salvar</Button>
            <Button type="button" variant="secondary" onClick={handleClose}>Cancelar</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
