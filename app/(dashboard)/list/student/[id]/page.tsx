import Announcements from "@/app/components/Announcements";
import Performance from "@/app/components/Performance";
import Shortcuts from "@/app/components/Shortcuts";
import { DetailsCard } from "@/app/components/DetailsHeader";
import {
  Calendar,
  Phone,
  Mail,
  GraduationCap,
  Notebook,
  Users,
} from "lucide-react";

const studentData = {
  name: "Sarah Johnson",
  description: "An enthusiastic and dedicated student excelling in academics and extracurricular activities.",
  imageUrl: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1200",
  performanceData: [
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
  ],
  contactInfo: [
    {
      icon: GraduationCap,
      label: "Grade",
      value: "Grade 10",
    },
    {
      icon: Calendar,
      label: "Birth Date",
      value: "January 2010",
    },
    {
      icon: Mail,
      label: "Email",
      value: "student@school.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 555 123 4567",
    },
  ],
};

export default function StudentDetailsPage() {
  return (
    <div className="p-2 sm:p-4 flex flex-col lg:flex-row gap-3 sm:gap-4">
      {/* left Side */}
      <div className="w-full lg:w-2/3 flex flex-col gap-3 sm:gap-4">
        <DetailsCard {...studentData} />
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
