"use client";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// #region Sample data
const data = [
  {
    day: "Mon",
    boys: 85,
    girls: 90,
  },
  {
    day: "Tue",
    boys: 92,
    girls: 88,
  },
  {
    day: "Wed",
    boys: 78,
    girls: 95,
  },
  {
    day: "Thu",
    boys: 88,
    girls: 82,
  },
  {
    day: "Fri",
    boys: 95,
    girls: 93,
  },
];

// #endregion
function Example() {
  return (
    <BarChart
      width={600}
      height={350}
      data={data}
      margin={{
        top: 20,
        right: 20,
        left: 10,
        bottom: 20,
      }}
      barCategoryGap="20%"
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis
        dataKey="day"
        tick={{ fill: "#666" }}
        stroke="#999"
        tickLine={false}
      />
      <YAxis tick={{ fill: "#666" }} stroke="#999" tickLine={false} />
      <Tooltip
        contentStyle={{
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "10px",
        }}
        labelStyle={{ fontWeight: "NORMAL" }}
        cursor={{ fill: "rgba(0, 0, 0, 0.05)" }}
      />

      <Bar
        dataKey="boys"
        fill="#C3EBFA"
        activeBar={<Rectangle fill="#93D5F5" stroke="#5AB4E8" />}
        name="Boys"
        radius={[8, 8, 0, 0]}
      />
      <Bar
        dataKey="girls"
        fill="#FAE27C"
        activeBar={<Rectangle fill="#F5D84A" stroke="#E8C31E" />}
        name="Girls"
        radius={[8, 8, 0, 0]}
      />
    </BarChart>
  );
}

export default function AttendanceChart() {
  return (
    <div className="bg-white p-4 rounded-2xl flex flex-col gap-4 w-full h-full">
      {/* title */}
      <div className="flex justify-between items-center">
        <h1 className="text-black text-lg font-semibold">Attendance</h1>
        <button className="text-gray-600 hover:text-gray-800 text-xl font-bold leading-none cursor-pointer transition-colors">
          ⋮
        </button>
      </div>
      {/* chart */}
      <div className="w-full flex-1 flex items-center justify-center">
        <Example />
      </div>
    </div>
  );
}
