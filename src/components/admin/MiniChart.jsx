import { LineChart, Line, ResponsiveContainer } from "recharts";

export default function MiniChart({ data }) {


  return (
    <div style={{ width: "100%", height: 50 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#18051eff" 
            strokeWidth={2} 
            dot={false} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
