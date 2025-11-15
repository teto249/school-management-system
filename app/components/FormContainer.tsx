'use client';
import FormModal from './FormModal';
import TeacherForm from './forms/TeacherForm';
import StudentForm from './forms/StudentForm';
import ParentForm from './forms/ParentForm';
import DeleteForm from './forms/DeleteForm';
import { FormData, TeacherFormData, StudentFormData, ParentFormData } from '../types/forms';

export type FormType = 'create' | 'update' | 'delete' | 'view';
export type EntityType = 'teacher' | 'student' | 'parent';

type FormContainerProps = {
  isOpen: boolean;
  onClose: () => void;
  formType: FormType;
  entityType: EntityType;
  data?: FormData;
  onSubmit?: (data: FormData) => void;
  onDelete?: () => void;
};

export default function FormContainer({
  isOpen,
  onClose,
  formType,
  entityType,
  data,
  onSubmit,
  onDelete,
}: FormContainerProps) {
  // Get modal title based on form type and entity
  const getTitle = () => {
    const entityName = entityType.charAt(0).toUpperCase() + entityType.slice(1);
    
    if (formType === 'create') return `Create New ${entityName}`;
    if (formType === 'update') return `Update ${entityName}`;
    if (formType === 'delete') return `Delete ${entityName}`;
    if (formType === 'view') return `${entityName} Details`;
    
    return entityName;
  };

  // Handle form submission
  const handleSubmit = (formData: FormData) => {
    if (onSubmit) {
      onSubmit(formData);
    }
    console.log(`${formType} ${entityType}:`, formData);
    onClose();
  };

  // Handle deletion
  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
    console.log(`Delete ${entityType} with ID:`, data?.id);
    onClose();
  };

  // Render appropriate form based on entity type and form type
  const renderForm = () => {
    // Delete confirmation
    if (formType === 'delete') {
      return (
        <DeleteForm
          itemName={data?.name || 'this item'}
          itemType={entityType}
          onConfirm={handleDelete}
          onCancel={onClose}
        />
      );
    }

    // View mode (can be added later)
    if (formType === 'view') {
      return (
        <div className="p-6">
          <p className="text-gray-600">View mode coming soon...</p>
        </div>
      );
    }

    // Create/Update forms
    switch (entityType) {
      case 'teacher':
        return (
          <TeacherForm
            data={formType === 'update' && data ? data as TeacherFormData : undefined}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        );
      
      case 'student':
        return (
          <StudentForm
            data={formType === 'update' && data ? data as StudentFormData : undefined}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        );
      
      case 'parent':
        return (
          <ParentForm
            data={formType === 'update' && data ? data as ParentFormData : undefined}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <FormModal isOpen={isOpen} onClose={onClose} title={getTitle()}>
      {renderForm()}
    </FormModal>
  );
}
