
import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Oct", netFollows: 1, impressions: 546, engagements: 15, engagementRate: 2.75, posts: 1 },
  { month: "Nov", netFollows: 4, impressions: 8007, engagements: 245, engagementRate: 3.06, posts: 12 },
  { month: "Dec", netFollows: 18, impressions: 7342, engagements: 298, engagementRate: 4.06, posts: 19 },
  { month: "Jan", netFollows: 38, impressions: 9767, engagements: 368, engagementRate: 3.77, posts: 26 },
  { month: "Feb", netFollows: 25, impressions: 31213, engagements: 796, engagementRate: 2.55, posts: 12 },
];

export default function TwitterDashboard() {
  return (
    <div className="p-4 space-y-6">
      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-2">Net Follower Growth</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="netFollows" stroke="#8884d8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-2">Impressions vs Engagements</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="impressions" fill="#82ca9d" />
            <Bar dataKey="engagements" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-2">Engagement Rate (%)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="engagementRate" stroke="#ff7300" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-2">Posts vs Engagement</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="posts" fill="#00c49f" />
            <Bar dataKey="engagements" fill="#ffbb28" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
