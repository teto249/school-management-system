"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Jan",
    Income: 4000,
    Expense: 2400,
  },
  {
    name: "Feb",
    Income: 3000,
    Expense: 1398,
  },
  {
    name: "Mar",
    Income: 2000,
    Expense: 9800,
  },
  {
    name: "Apr",
    Income: 2780,
    Expense: 3908,
  },
  {
    name: "May",
    Income: 1890,
    Expense: 4800,
  },
  {
    name: "Jun",
    Income: 2390,
    Expense: 3800,
  },
  {
    name: "Jul",
    Income: 3490,
    Expense: 4300,
  },
  {
    name: "Aug",
    Income: 2000,
    Expense: 9800,
  },
  {
    name: "Sep",
    Income: 2780,
    Expense: 3908,
  },
  {
    name: "Oct",
    Income: 1890,
    Expense: 4800,
  },
  {
    name: "Nov",
    Income: 2390,
    Expense: 3800,
  },
  {
    name: "Dec",
    Income: 3490,
    Expense: 4300,
  },
];

export default function FinanceChart() {
  return (
    <div className="bg-white p-4 rounded-2xl flex flex-col w-full h-full overflow-hidden">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-black text-lg font-semibold">Finance</h1>
        <button className="text-gray-600 hover:text-gray-800 text-xl font-bold leading-none cursor-pointer transition-colors">
          ⋮
        </button>
      </div>
      <div className="w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 15,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#666", fontSize: 11 }}
              tickMargin={5}
              stroke="#999"
              interval={0}
            />
            <YAxis
              tick={{ fill: "#666", fontSize: 11 }}
              tickMargin={5}
              stroke="#999"
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            />
            <Legend
              align="center"
              verticalAlign="top"
              wrapperStyle={{ paddingBottom: "10px" }}
              iconSize={10}
            />
            <Line
              type="bump"
              dataKey="Expense"
              stroke="#C3EBFA"
              strokeWidth={2.5}
              dot={{ fill: "#C3EBFA", r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="Income"
              stroke="#CFCEFF"
              strokeWidth={2.5}
              dot={{ fill: "#CFCEFF", r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
