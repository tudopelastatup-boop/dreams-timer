import React from 'react';
import { useCRMState } from './crm/hooks/useCRMState';
import { mockActivities, mockAttachments, mockResponsibles } from './crm/data';
import { CRMHeader } from './crm/components/CRMHeader';
import { KanbanBoard } from './crm/components/KanbanBoard';
import { ListView } from './crm/components/ListView';
import { FilterPanel } from './crm/components/FilterPanel';
import { LeadDetailModal } from './crm/components/LeadDetailModal';
import { ManageStatusModal } from './crm/components/ManageStatusModal';
import { StatusForm } from './crm/components/StatusForm';
import { ManageFieldsModal } from './crm/components/ManageFieldsModal';

export const CRM: React.FC = () => {
  const state = useCRMState();

  return (
    <div className="flex flex-col h-full relative" onClick={() => state.setColumnMenuOpen(null)}>
      {/* Header */}
      <CRMHeader
        isListView={state.isListView}
        filters={state.filters}
        setFilters={state.setFilters}
        isFilterActive={state.isFilterActive}
        onOpenFilters={() => state.setShowFilters(true)}
        onOpenManageStatus={() => state.setIsManageStatusOpen(true)}
        onOpenManageFields={() => state.setIsManageFieldsOpen(true)}
        onNewLead={state.handleNewLead}
      />

      {/* Content */}
      {state.isListView ? (
        <ListView
          leads={state.paginatedLeads}
          statuses={state.statuses}
          currentPage={state.currentPage}
          totalPages={state.totalPages}
          itemsPerPage={state.itemsPerPage}
          totalFiltered={state.filteredLeads.length}
          onPageChange={state.setCurrentPage}
          onSelectLead={state.setSelectedLead}
        />
      ) : (
        <KanbanBoard
          statuses={state.statuses}
          getLeadsByStatus={state.getLeadsByStatus}
          columnMenuOpen={state.columnMenuOpen}
          setColumnMenuOpen={state.setColumnMenuOpen}
          onEditStatus={(status) => { state.setIsManageStatusOpen(true); state.setEditingStatus(status); }}
          onDeleteStatus={state.handleDeleteStatus}
          onSelectLead={state.setSelectedLead}
        />
      )}

      {/* Filter Panel */}
      {state.showFilters && (
        <FilterPanel
          statuses={state.statuses}
          filters={state.filters}
          setFilters={state.setFilters}
          onClose={() => state.setShowFilters(false)}
        />
      )}

      {/* Lead Detail Modal */}
      {state.selectedLead && (
        <LeadDetailModal
          leadForm={state.leadForm}
          setLeadForm={state.setLeadForm}
          statuses={state.statuses}
          fieldDefinitions={state.fieldDefinitions}
          activeTab={state.activeTab}
          setActiveTab={state.setActiveTab}
          activities={mockActivities}
          attachments={mockAttachments}
          responsibles={mockResponsibles}
          onSave={state.handleSaveLead}
          onClose={() => state.setSelectedLead(null)}
        />
      )}

      {/* Manage Status Modal */}
      {state.isManageStatusOpen && !state.editingStatus && (
        <ManageStatusModal
          statuses={state.statuses}
          onClose={() => state.setIsManageStatusOpen(false)}
          onEdit={state.setEditingStatus}
          onDelete={state.handleDeleteStatus}
          onNew={() => state.setEditingStatus('new')}
          onDragStart={state.onDragStart}
          onDragEnter={state.onDragEnter}
          onDragEnd={state.onDragEnd}
        />
      )}

      {/* Status Form (Create/Edit) */}
      {state.isManageStatusOpen && state.editingStatus && (
        <StatusForm
          editingStatus={state.editingStatus}
          customColor={state.customColor}
          setCustomColor={state.setCustomColor}
          showColorPicker={state.showColorPicker}
          setShowColorPicker={state.setShowColorPicker}
          onSave={state.handleSaveStatus}
          onClose={() => state.setEditingStatus(null)}
        />
      )}

      {/* Manage Fields Modal */}
      {state.isManageFieldsOpen && (
        <ManageFieldsModal
          fieldDefinitions={state.fieldDefinitions}
          onToggleVisibility={state.handleToggleFieldVisibility}
          onReorderFields={state.handleReorderFields}
          onUpdateField={state.handleUpdateFieldDefinition}
          onAddOption={state.handleAddFieldOption}
          onRemoveOption={state.handleRemoveFieldOption}
          onDeleteField={state.handleDeleteField}
          onAddField={state.handleAddField}
          onClose={() => state.setIsManageFieldsOpen(false)}
        />
      )}
    </div>
  );
};
