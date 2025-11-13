import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const TrendChart = ({ title, data, dataKey, color }) => (
  <div className="rounded-2xl border border-ayurveda-moss/20 bg-white p-6 shadow-lg">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-display text-lg text-ayurveda-forest">{title}</h3>
      <div className="rounded-full bg-ayurveda-sand px-3 py-1 text-xs text-ayurveda-dark/70">
        Last 2 weeks
      </div>
    </div>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`color-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.6} />
              <stop offset="95%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#d6c7ae" />
          <XAxis
            dataKey="date"
            stroke="#4f772d"
            tick={{ fontSize: 12 }}
            tickMargin={8}
          />
          <YAxis stroke="#4f772d" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff9f0",
              borderRadius: "12px",
              border: "1px solid rgba(79, 119, 45, 0.2)",
            }}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            fillOpacity={1}
            fill={`url(#color-${dataKey})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default TrendChart;
