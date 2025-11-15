import Image from "next/image";
import {
  Calendar,
  Phone,
  Mail,

  Notebook,

  GraduationCap,
  Users,
} from "lucide-react";
import BigCalendar from "./BigCalender";

const performanceData = [
  {
    icon: Calendar,
    label: "Attendance",
    count: 95,
  },
  {
    icon: GraduationCap,
    label: "Grade",
    count: "A+",
  },
  {
    icon: Notebook,
    label: "Subjects",
    count: 8,
  },
  {
    icon: Users,
    label: "Classes",
    count: 6,
  },
];

function PerformanceCard({
  icon,
  count,
  label,
}: {
  icon: React.ReactNode;
  count: number | string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow h-full">
      <div className="text-blue-500 bg-blue-50 p-3 rounded-lg shrink-0">{icon}</div>
      <div className="min-w-0 flex-1">
        <div className="text-2xl font-bold text-gray-800">{count}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}

function SummaryCard() {
  return (
    <div className="grid grid-cols-2 gap-3 h-full">
      {performanceData.map((item, index) => {
        return (
          <PerformanceCard
            key={index}
            icon={<item.icon strokeWidth={2} size={24} />}
            count={item.count}
            label={item.label}
          />
        );
      })}
    </div>
  );
}

function InfoContainer() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 h-full">
      <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto sm:mx-0 shrink-0">
        <Image
          className="object-cover w-full h-full rounded-full ring-4 ring-white shadow-lg"
          src={
            "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1200"
          }
          alt={"Student Name"}
          width={144}
          height={144}
        />
      </div>
      <div className="flex flex-col justify-center gap-2 sm:gap-3 flex-1 min-w-0">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 text-center sm:text-left">
          Sarah Johnson
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center sm:text-left">
          An enthusiastic and dedicated student excelling in academics and extracurricular activities.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs font-medium mt-2">
          <div className="flex items-center gap-2 text-gray-700">
            <div className="bg-blue-50 p-2 rounded-md shrink-0">
              <GraduationCap width={14} height={14} strokeWidth={1.5} className="text-blue-600" />
            </div>
            <span className="truncate">Grade 10</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <div className="bg-blue-50 p-2 rounded-md shrink-0">
              <Calendar width={14} height={14} strokeWidth={1.5} className="text-blue-600" />
            </div>
            <span className="truncate">January 2010</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <div className="bg-blue-50 p-2 rounded-md shrink-0">
              <Mail width={14} height={14} strokeWidth={1.5} className="text-blue-600" />
            </div>
            <span className="truncate">student@school.com</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <div className="bg-blue-50 p-2 rounded-md shrink-0">
              <Phone width={14} height={14} strokeWidth={1.5} className="text-blue-600" />
            </div>
            <span className="truncate">+1 555 123 4567</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DetailsCard() {
  return (
    <div className="h-full">
      <div className="flex flex-col lg:flex-row gap-4 w-full">
        <div className="flex-1 lg:flex-2 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm">
          <InfoContainer />
        </div>
        <div className="flex-1 lg:flex-1">
          <SummaryCard />
        </div>
      </div>

      <div className="h-full">
        <BigCalendar />
      </div>
    </div>
  );
}
