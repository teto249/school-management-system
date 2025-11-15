import ListHeader from "@/app/components/ListHeader";
import ListItem from "@/app/components/ListItem";
import Pagination from "@/app/components/Pagination";
import { announcementsData } from "@/app/lib/data";
import { Plus, Search } from "lucide-react";

export default function AnnouncementsListPage() {
  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-gray-800">All Announcements</h1>
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-md ring-1 ring-gray-300 bg-white w-full md:w-auto">
            <Search size={16} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search announcements..."
              className="outline-none bg-transparent text-sm w-full md:w-[200px]"
            />
          </div>
          {/* Buttons */}
          <div className="flex gap-3 items-center self-end">
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-200 hover:bg-amber-300 transition-colors">
              <Search size={16} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-200 hover:bg-amber-300 transition-colors">
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* LIST */}
      <div className="flex flex-col gap-2">
        <ListHeader type="announcement" />
        {announcementsData.map((announcement) => (
          <ListItem key={announcement.id} type="announcement" item={announcement} />
        ))}
      </div>

      {/* PAGINATION */}
      <Pagination />
    </div>
  );
}
