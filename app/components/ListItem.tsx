'use client';
import Image from "next/image";
import { Eye, Trash } from "lucide-react";
import { useState } from "react";
import FormContainer, { EntityType, FormType } from "./FormContainer";
import { FormData } from "../types/forms";

interface TeacherInterface {
  id: number;
  teacherId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  subjects: string[];
  classes: string[];
  address: string;
}

interface StudentInterface {
  id: number;
  studentId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  class: string;
  address: string;
  grade: number;
}

interface ParentInterface {
  id: number;
  name: string;
  students: string[];
  email: string;
  phone: string;
  address: string;
}

interface ClassInterface {
  id: number;
  name: string;
  capacity: number;
  grade: number;
  supervisor: string;
}

interface SubjectInterface {
  id: number;
  name: string;
  teachers: string[];
}

interface LessonInterface {
  id: number;
  subject: string;
  class: string;
  teacher: string;
}

interface ExamInterface {
  id: number;
  subject: string;
  class: string;
  teacher: string;
  date: string;
}

interface AssignmentInterface {
  id: number;
  subject: string;
  class: string;
  teacher: string;
  dueDate: string;
}

interface ResultInterface {
  id: number;
  subject: string;
  class: string;
  teacher: string;
  student: string;
  date: string;
  type: string;
  score: number;
}

interface EventInterface {
  id: number;
  title: string;
  class: string;
  date: string;
  startTime: string;
  endTime: string;
}

interface AnnouncementInterface {
  id: number;
  title: string;
  class: string;
  date: string;
}

type ListItemProps =
  | { type: "teacher"; item: TeacherInterface }
  | { type: "student"; item: StudentInterface }
  | { type: "parent"; item: ParentInterface }
  | { type: "class"; item: ClassInterface }
  | { type: "subject"; item: SubjectInterface }
  | { type: "lesson"; item: LessonInterface }
  | { type: "exam"; item: ExamInterface }
  | { type: "assignment"; item: AssignmentInterface }
  | { type: "result"; item: ResultInterface }
  | { type: "event"; item: EventInterface }
  | { type: "announcement"; item: AnnouncementInterface }
  | { item: TeacherInterface; type?: never }; // Default to teacher for backward compatibility

export default function ListItem(props: ListItemProps) {
  const type = props.type || "teacher";
  const item = props.item;

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formType, setFormType] = useState<FormType>('view');

  // Type guard helpers
  const isTeacher = type === "teacher";
  const isStudent = type === "student";
  const isParent = type === "parent";
  const isClass = type === "class";
  const isSubject = type === "subject";
  const isLesson = type === "lesson";
  const isExam = type === "exam";
  const isAssignment = type === "assignment";
  const isResult = type === "result";
  const isEvent = type === "event";
  const isAnnouncement = type === "announcement";

  // Check if entity supports forms
  const hasFormSupport = isTeacher || isStudent || isParent;

  // Handle view/edit action
  const handleView = () => {
    if (hasFormSupport) {
      setFormType('update');
      setIsModalOpen(true);
    }
  };

  // Handle delete action
  const handleDelete = () => {
    if (hasFormSupport) {
      setFormType('delete');
      setIsModalOpen(true);
    }
  };

  // Handle form submission
  const handleFormSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    // TODO: Implement actual API call here
  };

  // Handle deletion confirmation
  const handleDeleteConfirm = () => {
    console.log('Delete confirmed for:', item);
    // TODO: Implement actual API call here
  };

  // Convert item to FormData based on type
  const getFormData = (): FormData | undefined => {
    if (isTeacher) return item as FormData;
    if (isStudent) return item as FormData;
    if (isParent) return item as FormData;
    return undefined;
  };

  // Get classes safely - handle both 'class' and 'classes' properties
  const getClasses = () => {
    if ("classes" in item) return item.classes.join(", ");
    if ("class" in item) return item.class;
    return null;
  };

  // Parent, Class, Subject, Lesson, Exam, Assignment, Result, Event, Announcement use different grids
  const gridCols = isParent
    ? "grid-cols-[2fr_1fr_auto] md:grid-cols-[2fr_1.5fr_auto] lg:grid-cols-[2fr_1.5fr_1fr_1.5fr_auto]"
    : isClass
      ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_1.5fr_auto]"
      : isSubject
        ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1.5fr_auto] lg:grid-cols-[2fr_1.5fr_auto]"
        : isLesson
          ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_auto]"
          : isExam || isAssignment
            ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"
            : isResult
              ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"
              : isEvent
                ? "grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]"
                : isAnnouncement
                  ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_auto]"
                  : "grid-cols-[2fr_1fr_auto] md:grid-cols-[2fr_1.5fr_1fr_auto] lg:grid-cols-[2fr_1fr_1.5fr_1fr_1fr_1.5fr_auto]";

  return (
    <div className={`grid ${gridCols} hover:bg-green-50 rounded-md gap-4 odd:bg-gray-50 px-4 py-2 items-center transition-colors text-sm text-gray-600`}>
      {/* Info - name, email, photo - always visible */}
      <div className="flex gap-3 items-center min-w-0">
        {!isParent && !isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
          <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
            <Image
              className="object-cover w-full h-full"
              src={"photo" in item ? item.photo : ""}
              alt={"name" in item ? item.name : ""}
              width={40}
              height={40}
            />
          </div>
        )}

        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">
            {isClass || isSubject
              ? (item as ClassInterface | SubjectInterface).name
              : isLesson || isExam || isAssignment || isResult
                ? (item as LessonInterface | ExamInterface | AssignmentInterface | ResultInterface).subject
                : isEvent || isAnnouncement
                  ? (item as EventInterface | AnnouncementInterface).title
                  : (item as TeacherInterface | StudentInterface | ParentInterface).name}
          </p>
          {!isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
            <p className="text-xs text-gray-500 truncate">
              {"email" in item ? item.email : ""}
            </p>
          )}
        </div>
      </div>

      {/* Visible on md+ (always visible for events) */}
      <div className={isEvent ? "truncate" : "hidden md:block truncate"}>
        {isTeacher && (item as TeacherInterface).subjects.join(", ")}
        {isStudent && `Grade ${(item as StudentInterface).grade}`}
        {isParent && (item as ParentInterface).students.join(", ")}
        {isClass && (item as ClassInterface).capacity}
        {isSubject && (item as SubjectInterface).teachers.join(", ")}
        {isLesson && (item as LessonInterface).class}
        {isExam && (item as ExamInterface).class}
        {isAssignment && (item as AssignmentInterface).class}
        {isResult && (item as ResultInterface).student}
        {isEvent && (item as EventInterface).class}
        {isAnnouncement && (item as AnnouncementInterface).class}
      </div>

      {/* Third column - visible on lg+ for lessons, classes, exams, assignments, results, events, announcements (always visible for events) */}
      {(isClass || isLesson || isExam || isAssignment || isResult || isEvent || isAnnouncement) && (
        <div className={isEvent ? "truncate" : "hidden lg:block truncate"}>
          {isClass && `Grade ${(item as ClassInterface).grade}`}
          {isLesson && (item as LessonInterface).teacher}
          {isExam && (item as ExamInterface).teacher}
          {isAssignment && (item as AssignmentInterface).teacher}
          {isResult && (item as ResultInterface).class}
          {isEvent && new Date((item as EventInterface).date).toLocaleDateString()}
          {isAnnouncement && new Date((item as AnnouncementInterface).date).toLocaleDateString()}
        </div>
      )}

      {/* Fourth column - visible on lg+ for exams, assignments, results (always visible for events - Start Time) */}
      {(isExam || isAssignment || isResult || isEvent) && (
        <div className={isEvent ? "truncate" : "hidden lg:block truncate"}>
          {isExam && new Date((item as ExamInterface).date).toLocaleDateString()}
          {isAssignment && new Date((item as AssignmentInterface).dueDate).toLocaleDateString()}
          {isResult && `${(item as ResultInterface).score}%`}
          {isEvent && (item as EventInterface).startTime}
        </div>
      )}

      {/* Fifth column - End Time (only for events) */}
      {isEvent && (
        <div className="truncate">
          {(item as EventInterface).endTime}
        </div>
      )}

      {/* Visible on md+ - NOT for parents, classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isParent && !isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden md:block truncate" title={getClasses() || ""}>
          {getClasses()}
        </div>
      )}

      {/* Visible on lg+ only - NOT for parents, classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isParent && !isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block truncate">
          {isTeacher && (item as TeacherInterface).teacherId}
          {isStudent && (item as StudentInterface).studentId}
        </div>
      )}

      {/* Supervisor for classes, Phone for others - NOT for subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block truncate">
          {isClass ? (item as ClassInterface).supervisor : "phone" in item ? item.phone : ""}
        </div>
      )}

      {/* Address column - NOT for classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block truncate" title={"address" in item ? item.address : ""}>
          {"address" in item ? item.address : ""}
        </div>
      )}

      {/* Actions - always visible */}
      <div className="flex gap-2 justify-end">
        <button 
          onClick={handleView}
          className="p-2 rounded-full bg-sky-100 hover:bg-sky-200 transition-colors"
        >
          <Eye size={16} className="text-sky-700" />
        </button>
        <button 
          onClick={handleDelete}
          className="p-2 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors"
        >
          <Trash size={16} className="text-purple-700" />
        </button>
      </div>

      {/* Form Modal */}
      {hasFormSupport && (
        <FormContainer
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          formType={formType}
          entityType={type as EntityType}
          data={getFormData()}
          onSubmit={handleFormSubmit}
          onDelete={handleDeleteConfirm}
        />
      )}
    </div>
  );
}
