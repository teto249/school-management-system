// Form data types
export type TeacherFormData = {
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

export type StudentFormData = {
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

export type ParentFormData = {
  id?: number;
  name: string;
  email: string;
  phone: string;
  students: string[];
  address: string;
};

export type FormData = TeacherFormData | StudentFormData | ParentFormData;
