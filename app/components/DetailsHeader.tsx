import Image from "next/image";
import { LucideIcon } from "lucide-react";
import BigCalendar from "./BigCalender";

type PerformanceData = {
  icon: LucideIcon;
  label: string;
  count: number | string;
};

type ContactInfo = {
  icon: LucideIcon;
  label: string;
  value: string;
};

type DetailsHeaderProps = {
  name: string;
  description: string;
  imageUrl: string;
  performanceData: PerformanceData[];
  contactInfo: ContactInfo[];
};

function PerformanceCard({
  icon: Icon,
  count,
  label,
}: {
  icon: LucideIcon;
  count: number | string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow h-full">
      <div className="text-blue-500 bg-blue-50 p-3 rounded-lg shrink-0">
        <Icon strokeWidth={2} size={24} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-2xl font-bold text-gray-800">{count}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}

function SummaryCard({ performanceData }: { performanceData: PerformanceData[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 h-full">
      {performanceData.map((item, index) => (
        <PerformanceCard
          key={index}
          icon={item.icon}
          count={item.count}
          label={item.label}
        />
      ))}
    </div>
  );
}

function InfoContainer({
  name,
  description,
  imageUrl,
  contactInfo,
}: {
  name: string;
  description: string;
  imageUrl: string;
  contactInfo: ContactInfo[];
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 h-full">
      <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto sm:mx-0 shrink-0">
        <Image
          className="object-cover w-full h-full rounded-full ring-4 ring-white shadow-lg"
          src={imageUrl}
          alt={name}
          width={144}
          height={144}
        />
      </div>
      <div className="flex flex-col justify-center gap-2 sm:gap-3 flex-1 min-w-0">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 text-center sm:text-left">
          {name}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center sm:text-left">
          {description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs font-medium mt-2">
          {contactInfo.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-700">
              <div className="bg-blue-50 p-2 rounded-md shrink-0">
                <item.icon width={14} height={14} strokeWidth={1.5} className="text-blue-600" />
              </div>
              <span className="truncate">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DetailsCard({
  name,
  description,
  imageUrl,
  performanceData,
  contactInfo,
}: DetailsHeaderProps) {
  return (
    <div className="h-full">
      <div className="flex flex-col lg:flex-row gap-4 w-full">
        <div className="flex-1 lg:flex-2 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm">
          <InfoContainer
            name={name}
            description={description}
            imageUrl={imageUrl}
            contactInfo={contactInfo}
          />
        </div>
        <div className="flex-1 lg:flex-1">
          <SummaryCard performanceData={performanceData} />
        </div>
      </div>

      <div className="h-full">
        <BigCalendar />
      </div>
    </div>
  );
}
