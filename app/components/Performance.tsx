'use client';
import { Pie, PieChart, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Score', value: 92, fill: "#C3EBFA" },
  { name: 'Remaining', value: 8, fill: "#FAE27C" },
];

export default function Performance() {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm relative">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-base sm:text-lg font-semibold text-gray-800">Performance</h1>
        <button className="text-gray-400 hover:text-gray-600">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
          </svg>
        </button>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              dataKey="value"
              startAngle={180}
              endAngle={0}
              data={data}
              cx="50%"
              cy="65%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"

            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">9.2</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">of 10 max LTS</p>
        </div>
        <h2 className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-gray-600">1st Semester  - 2nd Semester </h2>
      </div>
    </div>
  );
}