import { ScanSearch } from "lucide-react";

export default function SearchButton() {
  return (
    <div className=" flex items-center gap-2 rounded-full ring-2 ring-gray-300 px-4 py-2 bg-white shadow-sm hover:ring-gray-400 transition-all">
      <ScanSearch size={18} strokeWidth={2} className="text-gray-500" />
      <input
        type="search"
        placeholder="Search from table"
        className="bg-transparent outline-none text-sm w-[200px] placeholder:text-gray-400"
      />
    </div>
  );
}
