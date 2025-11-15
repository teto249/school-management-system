"use client";
import { Mars, Venus } from "lucide-react";
import { RadialBarChart, RadialBar } from "recharts";

// #region Sample data
const data = [
  {
    name: "Total",
    count: 106,
    fill: "#ffff",
  },
  {
    name: "Boys",
    count: 55,
    fill: "#C3EBFA",
  },
  {
    name: "Girls",
    count: 45,
    fill: "#FAE27C",
  },
];

const SimpleRadialBarChart = () => {
  return (
    <div className="bg-white p-4 rounded-2xl flex flex-col justify-between w-full h-full">
      {/* title */}
      <div className="flex justify-between items-center">
        <h1 className="text-black text-lg font-semibold">Students</h1>
        <button className="text-gray-600 hover:text-gray-800 text-xl font-bold leading-none cursor-pointer transition-colors">
          ⋮
        </button>
      </div>
      {/* chart */}
      <div className="w-full h-[75%] relative flex items-center justify-center ">
        <RadialBarChart
          width={250}
          height={250}
          cx="50%"
          cy="50%"
          innerRadius="40%"
          outerRadius="100%"
          barSize={32}
          data={data}
        >
          <RadialBar background dataKey="count" />
        </RadialBarChart>

        <div className="flex absolute gap-2">
          <Mars size={30} color="#C3EBFA" strokeWidth={2.5} />
          <Venus size={30} color="#FAE27C" strokeWidth={2.5} />
        </div>
      </div>
      {/* button */}
      <div className="flex justify-center gap-16">
        <div className="flex flex-col gap-1 items-center">
          <div className="w-5 h-5 rounded-full" style={{ backgroundColor: '#C3EBFA' }} />
          <h1 className="font-bold text-lg">1,264</h1>
          <h2 className="text-xs text-gray-400">Boys (55%)</h2>
        </div>
        <div className="flex flex-col gap-1 items-center">
          <div className="w-5 h-5 rounded-full" style={{ backgroundColor: '#FAE27C' }} />
          <h1 className="font-bold text-lg">1,234</h1>
          <h2 className="text-xs text-gray-400">Girls (45%)</h2>
        </div>
      </div>
    </div>
  );
};

export default SimpleRadialBarChart;
