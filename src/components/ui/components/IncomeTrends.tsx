"use client";
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  Line,
  ComposedChart,
  CartesianGrid,
} from "recharts";
const data = [
  { name: "Jan", income: 4000, growth: 20 },
  { name: "Feb", income: 6000, growth: 40 },
  { name: "March", income: 8000, growth: -20 },
  { name: "Apr", income: 3000, growth: 30 },
  { name: "May", income: 7000, growth: 50 },
  { name: "Jun", income: 2000, growth: -40 },
];
const IncomeTrends = () => {
  return (
    <div className="p-4 m-4 border rounded-xl shadow bg-white">
      <h3 className="text-gray-800 font-medium  mb-1">Income Trend</h3>
      <p className="text-gray-500 text-sm mb-4">
        Your monthly income and growth for the last 6 months
      </p>
      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="income" fill="#9b5de5" radius={[6, 6, 0, 0]} />
          <Line
            type="monotone"
            dataKey="growth"
            stroke="#f15bb5"
            strokeWidth={2}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
export default IncomeTrends;
