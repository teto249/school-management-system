type ListHeaderProps = {
  type?: "teacher" | "student" | "parent" | "class" | "subject" | "lesson" | "exam" | "assignment" | "result" | "event" | "announcement";
};

export default function ListHeader({ type = "teacher" }: ListHeaderProps) {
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

  // Parent uses a different grid (no ID column, no Class column)
  // Class uses 5 columns: Name, Capacity (md+), Grade (lg+), Supervisor (lg+), Actions
  // Subject uses 3 columns: Name, Teachers (md+), Actions
  // Lesson uses 4 columns: Subject, Class (md+), Teacher (lg+), Actions
  // Exam uses 5 columns: Subject, Class (md+), Teacher (lg+), Date (lg+), Actions
  // Assignment uses 5 columns: Subject, Class (md+), Teacher (lg+), Due Date (lg+), Actions
  // Result uses 5 columns: Subject, Student (md+), Class (lg+), Score (lg+), Actions
  // Event uses 6 columns: Title, Class, Date, Start Time, End Time, Actions (all visible at all breakpoints)
  // Announcement uses 4 columns: Title, Class (md+), Date (lg+), Actions
  const gridCols = isParent 
    ? "grid-cols-[2fr_1fr_auto] md:grid-cols-[2fr_1.5fr_auto] lg:grid-cols-[2fr_1.5fr_1fr_1.5fr_auto]"
    : isClass
    ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_1.5fr_auto]"
    : isSubject
    ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1.5fr_auto] lg:grid-cols-[2fr_1.5fr_auto]"
    : isLesson
    ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_auto]"
    : isEvent
    ? "grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]"
    : isAnnouncement
    ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_auto]"
    : isExam || isAssignment || isResult
    ? "grid-cols-[2fr_auto] md:grid-cols-[2fr_1fr_auto] lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"
    : "grid-cols-[2fr_1fr_auto] md:grid-cols-[2fr_1.5fr_1fr_auto] lg:grid-cols-[2fr_1fr_1.5fr_1fr_1fr_1.5fr_auto]";

  return (
    <div className={`grid ${gridCols} rounded-md gap-4 bg-gray-50 p-4 items-center text-sm font-semibold text-gray-700`}>
      {/* Info - always visible */}
      <div>
        {isClass && "Class Name"}
        {isSubject && "Subject Name"}
        {isLesson && "Subject"}
        {isExam && "Subject"}
        {isAssignment && "Subject"}
        {isResult && "Subject"}
        {isEvent && "Title"}
        {isAnnouncement && "Title"}
        {!isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && "Info"}
      </div>

      {/* Visible on md+ - dynamic based on type (always visible for events) */}
      <div className={isEvent ? "" : "hidden md:block"}>
        {isTeacher && "Subjects"}
        {isStudent && "Grade"}
        {isParent && "Students"}
        {isClass && "Capacity"}
        {isSubject && "Teachers"}
        {isLesson && "Class"}
        {isExam && "Class"}
        {isAssignment && "Class"}
        {isResult && "Student"}
        {isEvent && "Class"}
        {isAnnouncement && "Class"}
      </div>

      {/* Third column - visible on lg+ for classes, lessons, exams, assignments, results, events, announcements (always visible for events) */}
      {(isClass || isLesson || isExam || isAssignment || isResult || isEvent || isAnnouncement) && (
        <div className={isEvent ? "" : "hidden lg:block"}>
          {isClass && "Grade"}
          {isLesson && "Teacher"}
          {isExam && "Teacher"}
          {isAssignment && "Teacher"}
          {isResult && "Class"}
          {isEvent && "Date"}
          {isAnnouncement && "Date"}
        </div>
      )}

      {/* Fourth column - visible on lg+ for exams, assignments, results, and events (always visible for events) */}
      {(isExam || isAssignment || isResult || isEvent) && (
        <div className={isEvent ? "" : "hidden lg:block"}>
          {isExam && "Date"}
          {isAssignment && "Due Date"}
          {isResult && "Score"}
          {isEvent && "Start Time"}
        </div>
      )}

      {/* Fifth column - End Time for events (always visible) */}
      {isEvent && (
        <div>
          End Time
        </div>
      )}

      {/* Visible on md+ - NOT for parents, classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isParent && !isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden md:block">
          {isTeacher && "Classes"}
          {isStudent && "Class"}
        </div>
      )}

      {/* Visible on lg+ only - NOT for parents, classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isParent && !isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block">
          {isTeacher && "Teacher ID"}
          {isStudent && "Student ID"}
        </div>
      )}

      {/* Phone/Supervisor column - NOT for subjects, lessons, exams, assignments, results, or events */}
      {/* Phone/Supervisor - NOT for subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block">
          {isClass ? "Supervisor" : "Phone"}
        </div>
      )}

      {/* Address - NOT for classes, subjects, lessons, exams, assignments, results, events, or announcements */}
      {!isClass && !isSubject && !isLesson && !isExam && !isAssignment && !isResult && !isEvent && !isAnnouncement && (
        <div className="hidden lg:block">Address</div>
      )}

      {/* Actions - always visible */}
      <div className="text-right">Actions</div>
    </div>
  );
}