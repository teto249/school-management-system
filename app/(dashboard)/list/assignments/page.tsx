import ListHeader from "@/app/components/ListHeader";
import ListItem from "@/app/components/ListItem";
import Pagination from "@/app/components/Pagination";
import SearchButton from "@/app/components/SearchButton";
import { assignmentsData } from "@/app/lib/data";
import { MessageSquareText, Goal, Plus } from "lucide-react";

function Header() {
  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-bold text-gray-600">All Assignments</h1>
      <div className="hidden sm:flex items-center gap-8">
        <SearchButton />
        <button className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200">
          <MessageSquareText size={18} strokeWidth={2} />
        </button>
        <button className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200">
          <Goal size={18} strokeWidth={2} />
        </button>
        <button className="flex items-center justify-center w-10 rounded-full h-10 bg-amber-200">
          <Plus size={18} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

export default function AssignmentsListPage() {
  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* top */}
      <Header />
      {/* list */}
      <div className="flex flex-col gap-2">
        <ListHeader type="assignment" />
        {assignmentsData.map((assignment) => (
          <ListItem key={assignment.id} type="assignment" item={assignment} />
        ))}
      </div>
      {/* pagination */}
      <Pagination currentPage={1} totalPages={10} />
    </div>
  );
}
