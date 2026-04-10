import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Lead, Status, FieldDefinition, FieldOption, FilterState, LeadDetailTab } from '../types';
import { defaultFieldDefinitions, initialStatuses, generateMockLeads } from '../data';

export function useCRMState() {
  const location = useLocation();
  const isListView = location.pathname.includes('/list');

  // Core data
  const [statuses, setStatuses] = useState<Status[]>(initialStatuses);
  const [leads, setLeads] = useState<Lead[]>(() => generateMockLeads(45));
  const [fieldDefinitions, setFieldDefinitions] = useState<FieldDefinition[]>(defaultFieldDefinitions);

  // Filtering & Pagination
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ search: '', statusId: '', assignee: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal States
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isManageStatusOpen, setIsManageStatusOpen] = useState(false);
  const [isManageFieldsOpen, setIsManageFieldsOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<Status | null | 'new'>(null);
  const [columnMenuOpen, setColumnMenuOpen] = useState<string | null>(null);

  // Lead Detail
  const [activeTab, setActiveTab] = useState<LeadDetailTab>('timeline');
  const [leadForm, setLeadForm] = useState<Partial<Lead>>({});

  // Drag & Drop (statuses)
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  // Color Picker
  const [customColor, setCustomColor] = useState('#000000');
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Initialize lead form when selected
  useEffect(() => {
    if (selectedLead) {
      setLeadForm(selectedLead);
      setActiveTab('timeline');
    }
  }, [selectedLead]);

  // Derived State
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = lead.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        lead.email.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.statusId ? lead.statusId === filters.statusId : true;
      const matchesAssignee = filters.assignee ? lead.assignee === filters.assignee : true;
      return matchesSearch && matchesStatus && matchesAssignee;
    });
  }, [leads, filters]);

  const paginatedLeads = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredLeads.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredLeads, currentPage]);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const isFilterActive = !!(filters.statusId || filters.assignee);

  // Handlers
  const getLeadsByStatus = (statusId: string) => filteredLeads.filter(l => l.statusId === statusId);

  const handleNewLead = () => {
    const newLead: Lead = {
      id: Math.random().toString(),
      title: 'Novo Lead',
      subtitle: '',
      value: 'R$ 0,00',
      statusId: statuses[0]?.id || '1',
      assignee: 'EU',
      color: 'bg-gray-100 text-gray-600',
      email: '',
      phone: '',
      dataCadastro: new Date().toISOString().split('T')[0],
    };
    setSelectedLead(newLead);
  };

  const handleSaveLead = () => {
    if (!selectedLead) return;
    const isNew = !leads.find(l => l.id === selectedLead.id);
    if (isNew) {
      setLeads(prev => [...prev, leadForm as Lead]);
    } else {
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, ...leadForm } : l));
    }
    setSelectedLead(null);
  };

  const handleSaveStatus = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    let color = formData.get('color') as string;

    if (color === 'custom') color = customColor;

    if (editingStatus === 'new') {
      const newStatus: Status = {
        id: Math.random().toString(),
        name,
        description,
        color,
      };
      setStatuses([...statuses, newStatus]);
    } else if (editingStatus && typeof editingStatus === 'object') {
      setStatuses(statuses.map(s => s.id === editingStatus.id ? { ...s, name, description, color } : s));
    }
    setEditingStatus(null);
    setShowColorPicker(false);
  };

  const handleDeleteStatus = (id: string) => {
    if (confirm('Tem certeza? Os leads nesta coluna ficarão sem status.')) {
      setStatuses(statuses.filter(s => s.id !== id));
    }
  };

  // Sort / Drag Drop (statuses)
  const handleSort = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    const _statuses = [...statuses];
    const draggedItemContent = _statuses.splice(dragItem.current, 1)[0];
    _statuses.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = dragOverItem.current;
    dragOverItem.current = null;
    setStatuses(_statuses);
  };

  const onDragStart = (_e: React.DragEvent, index: number) => { dragItem.current = index; };
  const onDragEnter = (e: React.DragEvent, index: number) => { dragOverItem.current = index; e.preventDefault(); handleSort(); };
  const onDragEnd = () => { dragItem.current = null; dragOverItem.current = null; };

  // Field management handlers
  const handleUpdateFieldDefinition = (fieldId: string, updates: Partial<FieldDefinition>) => {
    setFieldDefinitions(prev => prev.map(f => f.id === fieldId ? { ...f, ...updates } : f));
  };

  const handleAddFieldOption = (fieldId: string, option: FieldOption) => {
    setFieldDefinitions(prev => prev.map(f =>
      f.id === fieldId ? { ...f, options: [...(f.options || []), option] } : f
    ));
  };

  const handleRemoveFieldOption = (fieldId: string, optionId: string) => {
    setFieldDefinitions(prev => prev.map(f =>
      f.id === fieldId ? { ...f, options: (f.options || []).filter(o => o.id !== optionId) } : f
    ));
  };

  const handleToggleFieldVisibility = (fieldId: string) => {
    setFieldDefinitions(prev => prev.map(f =>
      f.id === fieldId ? { ...f, visible: !f.visible } : f
    ));
  };

  const handleReorderFields = (fromIndex: number, toIndex: number) => {
    setFieldDefinitions(prev => {
      const updated = [...prev];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated.map((f, i) => ({ ...f, order: i }));
    });
  };

  const handleDeleteField = (fieldId: string) => {
    setFieldDefinitions(prev => prev.filter(f => f.id !== fieldId));
  };

  const handleAddField = (field: FieldDefinition) => {
    setFieldDefinitions(prev => [...prev, { ...field, order: prev.length }]);
  };

  return {
    // View
    isListView,

    // Data
    statuses,
    leads,
    fieldDefinitions,
    filteredLeads,
    paginatedLeads,
    totalPages,
    itemsPerPage,

    // Filters
    showFilters,
    setShowFilters,
    filters,
    setFilters,
    isFilterActive,
    currentPage,
    setCurrentPage,

    // Modals
    selectedLead,
    setSelectedLead,
    isManageStatusOpen,
    setIsManageStatusOpen,
    isManageFieldsOpen,
    setIsManageFieldsOpen,
    editingStatus,
    setEditingStatus,
    columnMenuOpen,
    setColumnMenuOpen,

    // Lead Detail
    activeTab,
    setActiveTab,
    leadForm,
    setLeadForm,

    // Color Picker
    customColor,
    setCustomColor,
    showColorPicker,
    setShowColorPicker,

    // Handlers
    getLeadsByStatus,
    handleNewLead,
    handleSaveLead,
    handleSaveStatus,
    handleDeleteStatus,

    // Drag & Drop (statuses)
    onDragStart,
    onDragEnter,
    onDragEnd,

    // Field management
    handleUpdateFieldDefinition,
    handleAddFieldOption,
    handleRemoveFieldOption,
    handleToggleFieldVisibility,
    handleReorderFields,
    handleDeleteField,
    handleAddField,
  };
}
