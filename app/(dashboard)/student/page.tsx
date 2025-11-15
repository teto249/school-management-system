import Announcements from "@/app/components/Announcements";
import BigCalendar from "@/app/components/BigCalender";
import EventCalender from "@/app/components/EventCalender";

export default function StudentPage() {
  return (
    <div className="p-2 flex gap-4 flex-col xl:flex-row overflow-x-hidden">
      {/* left Side */}
      <div className="w-full xl:w-2/3 flex flex-col gap-8">
        <div className="h-full bg-white p-4 rounded-md">
          <h1 className="text-xl font-semibold">Schedule (4A)</h1>
          <BigCalendar/>
        </div>
      </div>

      {/* right Side */}
      <div className=" xl:w-1/3">
        <EventCalender />
        <Announcements />
      </div>
    </div>
  );
}
