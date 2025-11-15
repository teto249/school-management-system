import { ScanSearch, MessageCircleCode, Bell, UserRound } from "lucide-react";
export default function Navbar() {
  return (
    <div className="flex items-center justify-between    p-4 ">
      {/* Search Bar */}
      <div className="hidden md:flex items-center gap-2 rounded-full ring-2 ring-gray-300 px-4 py-2 bg-white shadow-sm hover:ring-gray-400 transition-all">
        <ScanSearch size={18} strokeWidth={2} className="text-gray-500" />
        <input
          type="search"
          placeholder="Search..."
          className="bg-transparent outline-none text-sm w-[200px] placeholder:text-gray-400"
        />
      </div>
      {/* Icons and user  */}
      <div className="flex gap-6 items-center justify-end w-full">
        <div className="rounded-full flex items-center justify-center w-7 h-7 bg-white cursor-pointer">
          <MessageCircleCode strokeWidth={1.5} />
        </div>
        <div className="relative rounded-full flex items-center justify-center w-7 h-7 bg-white cursor-pointer">
          <Bell strokeWidth={1.5} />
          <div className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-purple-500 text-white text-[10px] font-bold rounded-full border-2 border-white">
            1
          </div>
        </div>
        <div className="flex font-medium text-xs text-gray-700 flex-col ">
          <p>John Doe</p>
          <p className="font-serif text-[10px] text-right text-gray-500 ">
            Student
          </p>
        </div>
        <div className="rounded-full flex items-center justify-center w-8 h-8 bg-indigo-900 cursor-pointer">
          <UserRound color="white" strokeWidth={1.5} size={20} />
        </div>
      </div>
    </div>
  );
}
