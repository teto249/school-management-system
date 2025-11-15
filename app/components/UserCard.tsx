export default function UserCard({ type }: { type: string }) {
  return (
    <div className="flex flex-col rounded-3xl flex-1 gap-4 p-4 min-w-fit  odd:bg-amber-200 even:bg-blue-200 ">
      <div className="flex flex-row justify-between items-center">
        <span className="rounded-full text-green-600 text-[10px] px-3 py-1.5 bg-white font-semibold shadow-sm">
          12/05/2025
        </span>
        <p className="text-white hover:text-gray-800 text-xl w-5 h-5 font-bold leading-none cursor-pointer transition-colors">
          ⋮
        </p>
      </div>
      <h1 className="font-bold text-xl">1,528</h1>
      <span className="text-gray-500 text-[12px] font-bold  ">{type}s</span>
    </div>
  );
}
