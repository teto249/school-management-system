import Link from "next/link";

const shortcuts = [
  {
    title: "Teachers Classes",
    href: "/list/classes",

    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Teachers Students",
    href: "/list/students",

    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Teachers Lessons",
    href: "/list/lessons",

    color: "bg-green-100 text-green-600",
  },
  {
    title: "Teachers Exams",
    href: "/list/exams",

    color: "bg-amber-100 text-amber-600",
  },

  {
    title: "Teachers Assignments",
    href: "/list/assignments",

    color: "bg-amber-100 text-amber-600",
  },
];

export default function Shortcuts() {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm">
      <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">
        Shortcuts
      </h3>
      <div className="grid grid-cols-3 gap-1 sm:gap-2">
        {shortcuts.map((shortcut) => (
          <Link
            key={shortcut.title}
            href={shortcut.href}
            className={` p-3 sm:p-4 rounded-md ${shortcut.color} hover:opacity-80 transition-opacity`}
          >
            <span className="text-xs font-medium text-center">
              {shortcut.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
