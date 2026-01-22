import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from "recharts";

interface AccountChartProps {
  data: { month: string; accounts: number }[];
}

const AccountChart: React.FC<AccountChartProps> = ({ data }) => {
  return (
    <div className="">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="accounts"
            stroke="#00BFFF"
            fill="rgba(0, 191, 255, 0.2)"
          />
          <Line
            type="monotone"
            dataKey="accounts"
            stroke="#00BFFF"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AccountChart;