import React, { useState, useMemo } from 'react';
import { Icon } from '../../../../components/Icon';

// Curated list of Material Symbols relevant for CRM / business fields
const iconCategories: { label: string; icons: string[] }[] = [
  {
    label: 'Pessoas',
    icons: ['person', 'group', 'badge', 'face', 'contacts', 'supervisor_account', 'handshake', 'support_agent', 'engineering', 'business_center'],
  },
  {
    label: 'Comunicação',
    icons: ['mail', 'call', 'chat', 'forum', 'campaign', 'notifications', 'send', 'mark_email_read', 'contact_mail', 'contact_phone'],
  },
  {
    label: 'Negócios',
    icons: ['work', 'store', 'shopping_cart', 'payments', 'account_balance', 'receipt_long', 'trending_up', 'monetization_on', 'sell', 'storefront'],
  },
  {
    label: 'Dados',
    icons: ['text_fields', 'notes', 'list', 'checklist', 'calendar_today', 'schedule', 'tag', 'label', 'bookmark', 'flag'],
  },
  {
    label: 'Status',
    icons: ['verified', 'star', 'favorite', 'thumb_up', 'priority_high', 'warning', 'check_circle', 'error', 'info', 'help'],
  },
  {
    label: 'Geral',
    icons: ['location_on', 'language', 'public', 'link', 'attachment', 'inventory_2', 'category', 'psychology', 'lightbulb', 'rocket_launch'],
  },
];

const allIcons = iconCategories.flatMap(c => c.icons);

interface Props {
  selectedIcon: string;
  onSelect: (icon: string) => void;
}

export const IconPicker: React.FC<Props> = ({ selectedIcon, onSelect }) => {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return iconCategories;
    const q = search.toLowerCase();
    return iconCategories
      .map(cat => ({
        ...cat,
        icons: cat.icons.filter(icon => icon.includes(q)),
      }))
      .filter(cat => cat.icons.length > 0);
  }, [search]);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Ícone</label>

      {/* Selected icon preview + toggle */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-3 w-full p-3 rounded-lg border border-gray-200 bg-white hover:border-gray-300 transition-all text-left"
      >
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Icon name={selectedIcon} size={22} className="text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">{selectedIcon}</p>
          <p className="text-xs text-gray-400">Clique para {expanded ? 'fechar' : 'alterar'}</p>
        </div>
        <Icon name={expanded ? 'expand_less' : 'expand_more'} size={20} className="text-gray-400" />
      </button>

      {/* Icon grid */}
      {expanded && (
        <div className="mt-2 border border-gray-200 rounded-lg bg-white overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
          {/* Search */}
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Icon name="search" size={16} className="absolute left-2.5 top-2 text-gray-400" />
              <input
                type="text"
                className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-gray-50"
                placeholder="Buscar ícone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Icons */}
          <div className="max-h-56 overflow-y-auto custom-scrollbar p-3 space-y-3">
            {filteredCategories.map(cat => (
              <div key={cat.label}>
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-1.5">{cat.label}</p>
                <div className="grid grid-cols-5 gap-1.5">
                  {cat.icons.map(icon => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => { onSelect(icon); setExpanded(false); setSearch(''); }}
                      className={`h-10 w-full rounded-lg flex items-center justify-center transition-all ${
                        selectedIcon === icon
                          ? 'bg-primary/10 text-primary ring-1 ring-primary/30'
                          : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                      }`}
                      title={icon}
                    >
                      <Icon name={icon} size={20} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {filteredCategories.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-4">Nenhum ícone encontrado</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
