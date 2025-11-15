import UserCard from "@/app/components/UserCard";
import RadioChart from "@/app/components/RadioChart";
import AttendanceChart from "@/app/components/AttendaceChart";
import FinanceChart from "@/app/components/FinanceChart";
import EventCalender from "@/app/components/EventCalender";
export default function AdminPage() {
  return (
    <div className="p-2 flex gap-4 flex-col lg:flex-row overflow-x-hidden">
      {/* left Side */}
      <div className="w-full lg:w-2/3 flex flex-col gap-4">
        <div className="flex  justify-between flex-wrap gap-4">
          <UserCard type="Teacher" />
          <UserCard type="Student" />
          <UserCard type="Parent" />
          <UserCard type="Staff" />
        </div>
        {/* mid chart */}
        <div className="flex gap-4 flex-col lg:flex-row ">
          {/* Count Chart */}
          <div className="w-full lg:w-1/3 h-[450px] overflow-hidden">
            <RadioChart></RadioChart>
          </div>
          {/* AttendanceChart */}
          <div className="w-full lg:w-2/3 h-[450px] overflow-hidden">
            <AttendanceChart />
          </div>
        </div>
        {/* button chart */}
        <div className="w-full h-[400px] overflow-hidden">
          <FinanceChart />
        </div>
      </div>

      {/* right Side */}
      <div className=" lg:w-1/3">
        <EventCalender />
      </div>
    </div>
  );
}
