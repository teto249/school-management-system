'use client';
import { AlertTriangle } from 'lucide-react';

type DeleteFormProps = {
  itemName: string;
  itemType: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function DeleteForm({ itemName, itemType, onConfirm, onCancel }: DeleteFormProps) {
  return (
    <div className="p-10">
      <div className="flex flex-col items-center text-center gap-6">
        {/* Animated Icon */}
        <div className="relative">
          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping" />
          <div className="relative p-6 rounded-full bg-linear-to-br from-red-50 to-red-100 ring-4 ring-red-100 shadow-lg">
            <AlertTriangle size={64} className="text-red-600" strokeWidth={2} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-3xl font-bold bg-linear-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
            Delete {itemType}?
          </h3>
          <p className="text-gray-600 text-lg max-w-md">
            You are about to permanently delete <span className="font-bold text-gray-900">&quot;{itemName}&quot;</span>
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border-2 border-red-200 rounded-xl mt-4">
            <span className="text-2xl">⚠️</span>
            <p className="text-sm text-red-700 font-semibold">
              This action cannot be undone
            </p>
          </div>
        </div>

        <div className="flex gap-4 mt-6 w-full max-w-md">
          <button
            onClick={onCancel}
            className="flex-1 px-6 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all hover:scale-[1.02]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3.5 rounded-xl bg-linear-to-r from-red-600 to-red-700 text-white font-semibold hover:shadow-xl transition-all hover:scale-[1.02] shadow-lg"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
