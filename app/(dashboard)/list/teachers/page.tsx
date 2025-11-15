import ListItem from "@/app/components/ListItem";
import SearchButton from "@/app/components/SearchButton";
import CreateButton from "@/app/components/CreateButton";
import { MessageSquareText, Goal } from "lucide-react";
import { teachersData } from "@/app/lib/data";
import ListHeader from "@/app/components/ListHeader";
import Pagination from "@/app/components/Pagination";

function Header() {
  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-bold text-gray-600">All Teachers</h1>
      <div className="hidden sm:flex items-center gap-4">
        <SearchButton />
        <button className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200 hover:bg-amber-300 transition-colors">
          <MessageSquareText size={18} strokeWidth={2} />
        </button>
        <button className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200 hover:bg-amber-300 transition-colors">
          <Goal size={18} strokeWidth={2} />
        </button>
        <CreateButton entityType="teacher" />
      </div>
    </div>
  );
}

export default function TeacherListPage() {
  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* top */}
      <Header />
      {/* list */}
      <div className="flex flex-col gap-2">
        <ListHeader type="teacher" />
        {teachersData.map((teacher) => {
          return <ListItem key={teacher.id} type="teacher" item={teacher} />;
        })}
      </div>
      {/* pagination */}
      <Pagination currentPage={1} totalPages={10} />
    </div>
  );
}
