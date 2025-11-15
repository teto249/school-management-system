'use client';
import { useState } from 'react';
import { Upload } from 'lucide-react';
import Image from 'next/image';

type StudentFormData = {
  id?: number;
  studentId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  grade: number;
  class: string;
  address: string;
};

type StudentFormProps = {
  data?: StudentFormData;
  onSubmit: (data: StudentFormData) => void;
  onCancel: () => void;
};

export default function StudentForm({ data, onSubmit, onCancel }: StudentFormProps) {
  const [formData, setFormData] = useState<StudentFormData>(data || {
    studentId: '',
    name: '',
    email: '',
    photo: '',
    phone: '',
    grade: 1,
    class: '',
    address: '',
  });

  const [photoPreview, setPhotoPreview] = useState<string>(data?.photo || '');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreview(result);
        setFormData({ ...formData, photo: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-8">
      {/* Photo Upload Section */}
      <div className="flex flex-col items-center gap-5 p-8 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border border-blue-100/50 shadow-sm">
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full opacity-30 blur group-hover:opacity-50 transition-opacity duration-300" />
          <div className="relative w-36 h-36 rounded-full overflow-hidden bg-white border-4 border-white shadow-xl ring-2 ring-blue-200">
            {photoPreview ? (
              <Image src={photoPreview} alt="Preview" fill className="object-cover" />
            ) : (
              <div className="flex items-center justify-center h-full text-blue-300 bg-linear-to-br from-blue-50 to-indigo-50">
                <Upload size={48} strokeWidth={1.5} />
              </div>
            )}
          </div>
        </div>
        <label className="cursor-pointer group">
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
          <div className="px-8 py-3 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold text-sm flex items-center gap-2 group-hover:scale-105">
            <Upload size={18} />
            <span>Upload Photo</span>
          </div>
        </label>
        <p className="text-xs text-gray-500">JPG, PNG or GIF (Max 5MB)</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-6">

        {/* Grid Layout for Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Student ID */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Student ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

          {/* Grade */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Grade <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((grade) => (
                <option key={grade} value={grade}>
                  Grade {grade}
                </option>
              ))}
            </select>
          </div>

          {/* Class */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Class <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.class}
              onChange={(e) => setFormData({ ...formData, class: e.target.value })}
              placeholder="e.g., 1A, 5B"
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
            {data ? '✓ Update Student' : '+ Create Student'}
          </button>
        </div>
      </div>
    </form>
  );
}
