'use client';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import FormContainer, { EntityType } from './FormContainer';
import { FormData } from '../types/forms';

type CreateButtonProps = {
  entityType: EntityType;
  onSubmit?: (data: FormData) => void;
};

export default function CreateButton({ entityType, onSubmit }: CreateButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (data: FormData) => {
    if (onSubmit) {
      onSubmit(data);
    }
    console.log('Create:', data);
    // TODO: Implement API call
  };

  const entityName = entityType.charAt(0).toUpperCase() + entityType.slice(1);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200 hover:bg-amber-300 transition-colors"
        title={`Create ${entityName}`}
      >
        <Plus size={18} strokeWidth={2} />
      </button>

      <FormContainer
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formType="create"
        entityType={entityType}
        onSubmit={handleSubmit}
      />
    </>
  );
}
