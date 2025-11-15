'use client';
import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';

type TeacherFormData = {
  id?: number;
  teacherId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  subjects: string[];
  classes: string[];
  address: string;
};

type TeacherFormProps = {
  data?: TeacherFormData;
  onSubmit: (data: TeacherFormData) => void;
  onCancel: () => void;
};

export default function TeacherForm({ data, onSubmit, onCancel }: TeacherFormProps) {
  const [formData, setFormData] = useState<TeacherFormData>(data || {
    teacherId: '',
    name: '',
    email: '',
    photo: '',
    phone: '',
    subjects: [],
    classes: [],
    address: '',
  });

  const [photoPreview, setPhotoPreview] = useState<string>(data?.photo || '');
  const [subjectInput, setSubjectInput] = useState('');
  const [classInput, setClassInput] = useState('');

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

  const handleAddSubject = () => {
    if (subjectInput.trim() && !formData.subjects.includes(subjectInput.trim())) {
      setFormData({ ...formData, subjects: [...formData.subjects, subjectInput.trim()] });
      setSubjectInput('');
    }
  };

  const handleRemoveSubject = (subject: string) => {
    setFormData({ ...formData, subjects: formData.subjects.filter(s => s !== subject) });
  };

  const handleAddClass = () => {
    if (classInput.trim() && !formData.classes.includes(classInput.trim())) {
      setFormData({ ...formData, classes: [...formData.classes, classInput.trim()] });
      setClassInput('');
    }
  };

  const handleRemoveClass = (className: string) => {
    setFormData({ ...formData, classes: formData.classes.filter(c => c !== className) });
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Teacher ID */}
          <div className="group">
            <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Teacher ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.teacherId}
              onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
              placeholder="Enter teacher ID"
              required
            />
          </div>

          {/* Name */}
          <div className="group">
            <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
              placeholder="Enter full name"
              required
            />
          </div>

          {/* Email */}
          <div className="group">
            <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
              placeholder="teacher@school.com"
              required
            />
          </div>

          {/* Phone */}
          <div className="group">
            <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>
        </div>

        {/* Address */}
        <div className="group">
          <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
            placeholder="123 Main St, City, State, ZIP"
            required
          />
        </div>

        {/* Subjects */}
        <div className="group">
          <label className=" text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Subjects
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={subjectInput}
              onChange={(e) => setSubjectInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubject())}
              placeholder="Add subject (e.g., Mathematics)..."
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
            />
            <button
              type="button"
              onClick={handleAddSubject}
              className="px-6 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all font-semibold shadow-sm hover:shadow-md hover:scale-105"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {formData.subjects.map((subject) => (
              <span
                key={subject}
                className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-xl text-sm font-medium border border-blue-200/50 shadow-sm hover:shadow transition-all"
              >
                {subject}
                <button
                  type="button"
                  onClick={() => handleRemoveSubject(subject)}
                  className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {formData.subjects.length === 0 && (
              <p className="text-sm text-gray-400 italic">No subjects added yet</p>
            )}
          </div>
        </div>

        {/* Classes */}
        <div className="group">
          <label className="text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Classes
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={classInput}
              onChange={(e) => setClassInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddClass())}
              placeholder="Add class (e.g., 5A)..."
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white hover:border-gray-300"
            />
            <button
              type="button"
              onClick={handleAddClass}
              className="px-6 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all font-semibold shadow-sm hover:shadow-md hover:scale-105"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {formData.classes.map((className) => (
              <span
                key={className}
                className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 rounded-xl text-sm font-medium border border-purple-200/50 shadow-sm hover:shadow transition-all"
              >
                {className}
                <button
                  type="button"
                  onClick={() => handleRemoveClass(className)}
                  className="hover:bg-purple-200 rounded-full p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {formData.classes.length === 0 && (
              <p className="text-sm text-gray-400 italic">No classes added yet</p>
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
            {data ? '✓ Update Teacher' : '+ Create Teacher'}
          </button>
        </div>
      </div>
    </form>
  );
}
