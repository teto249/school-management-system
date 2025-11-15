'use client';
import { useState } from 'react';
import { X } from 'lucide-react';

type ParentFormData = {
  id?: number;
  name: string;
  email: string;
  phone: string;
  students: string[];
  address: string;
};

type ParentFormProps = {
  data?: ParentFormData;
  onSubmit: (data: ParentFormData) => void;
  onCancel: () => void;
};

export default function ParentForm({ data, onSubmit, onCancel }: ParentFormProps) {
  const [formData, setFormData] = useState<ParentFormData>(data || {
    name: '',
    email: '',
    phone: '',
    students: [],
    address: '',
  });

  const [studentInput, setStudentInput] = useState('');

  const handleAddStudent = () => {
    if (studentInput.trim() && !formData.students.includes(studentInput.trim())) {
      setFormData({ ...formData, students: [...formData.students, studentInput.trim()] });
      setStudentInput('');
    }
  };

  const handleRemoveStudent = (student: string) => {
    setFormData({ ...formData, students: formData.students.filter(s => s !== student) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-8">
      {/* Header Section */}
      <div className="p-6 bg-linear-to-br from-green-50 via-emerald-50 to-teal-50 rounded-2xl border border-green-100/50 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl">👤</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Parent Information</h3>
            <p className="text-sm text-gray-500">Fill in the details below</p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-6">
        {/* Grid Layout for Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        {/* Students */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Children/Students
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={studentInput}
              onChange={(e) => setStudentInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddStudent())}
              placeholder="Add student name..."
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
            />
            <button
              type="button"
              onClick={handleAddStudent}
              className="px-6 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all font-semibold shadow-sm hover:shadow-md hover:scale-105"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {formData.students.map((student) => (
              <span
                key={student}
                className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-green-100 to-emerald-100 text-green-700 rounded-xl text-sm font-medium border border-green-200/50 shadow-sm hover:shadow transition-all"
              >
                {student}
                <button
                  type="button"
                  onClick={() => handleRemoveStudent(student)}
                  className="hover:bg-green-200 rounded-full p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {formData.students.length === 0 && (
              <p className="text-sm text-gray-400 italic">No students added yet</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-8 border-t-2 border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all hover:scale-[1.02]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3.5 rounded-xl bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold hover:shadow-xl transition-all hover:scale-[1.02] shadow-lg"
          >
            {data ? '✓ Update Parent' : '+ Create Parent'}
          </button>
        </div>
      </div>
    </form>
  );
}
