import Announcements from "@/app/components/Announcements";
import Performance from "@/app/components/Performance";
import Shortcuts from "@/app/components/Shortcuts";
import { DetailsCard } from "@/app/components/DetailsHeader";
import {
  Calendar,
  Phone,
  Mail,
  BookPlus,
  Notebook,
  Clapperboard,
} from "lucide-react";

const teacherData = {
  name: "Dean Guerrero",
  description: "Lorem Ipsum dolor site at the night that it will be next to the next morning",
  imageUrl: "https://images.pexels.com/photos/2888150/pexels-photo-2888150.jpeg?auto=compress&cs=tinysrgb&w=1200",
  performanceData: [
    {
      icon: Calendar,
      label: "Attendance",
      count: 120,
    },
    {
      icon: Notebook,
      label: "Branches",
      count: 2,
    },
    {
      icon: BookPlus,
      label: "Lessons",
      count: 15,
    },
    {
      icon: Clapperboard,
      label: "Classes",
      count: 6,
    },
  ],
  contactInfo: [
    {
      icon: BookPlus,
      label: "Subject",
      value: "A+",
    },
    {
      icon: Calendar,
      label: "Date",
      value: "January 2025",
    },
    {
      icon: Mail,
      label: "Email",
      value: "example@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 254 235 25",
    },
  ],
};

export default function TeacherDetailsPage() {
  return (
    <div className="p-2 sm:p-4 flex flex-col lg:flex-row gap-3 sm:gap-4">
      {/* left Side */}
      <div className="w-full lg:w-2/3 flex flex-col gap-3 sm:gap-4">
        <DetailsCard {...teacherData} />
      </div>

      {/* right Side */}
      <div className="w-full lg:w-1/3 flex flex-col gap-3 sm:gap-4">
        <Shortcuts />
        <Performance />
        <Announcements />
      </div>
    </div>
  );
}
