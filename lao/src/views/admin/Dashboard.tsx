import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Users, BookOpen, Heart, Activity, AlertTriangle } from "lucide-react";

const activityData = [
  { name: "Mon", seniors: 40, children: 24 },
  { name: "Tue", seniors: 30, children: 13 },
  { name: "Wed", seniors: 20, children: 98 },
  { name: "Thu", seniors: 27, children: 39 },
  { name: "Fri", seniors: 18, children: 48 },
  { name: "Sat", seniors: 23, children: 38 },
  { name: "Sun", seniors: 34, children: 43 },
];

const emotionData = [
  { name: "Joyful", value: 400 },
  { name: "Peaceful", value: 300 },
  { name: "Lonely", value: 100 },
  { name: "Anxious", value: 50 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function AdminDashboard() {
  return (
    <div className="p-8 bg-[#f8fbff] min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-800">系统管理后台</h1>
          <p className="text-slate-500">Elderly-Children Harmony Wisdom Platform</p>
        </div>
        <div className="flex gap-4">
          <StatCard icon={AlertTriangle} label="活跃预警" value="2" color="text-red-500" bg="bg-red-50" />
          <StatCard icon={Users} label="家庭总数" value="128" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="text-blue-500" /> 家庭活跃度走势
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="seniors" fill="#2377c7" radius={[4, 4, 0, 0]} name="老人端" />
                <Bar dataKey="children" fill="#ffb951" radius={[4, 4, 0, 0]} name="幼儿端" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Heart className="text-pink-500" /> 老人情感趋势分析
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emotionData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {emotionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {emotionData.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-slate-600">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <BookOpen className="text-green-500" /> 最新回忆内容审核
        </h3>
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-100 pb-4">
              <th className="pb-4">家庭ID</th>
              <th className="pb-4">老人记录</th>
              <th className="pb-4">解析状态</th>
              <th className="pb-4">安全检查</th>
              <th className="pb-4">操作</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            <tr className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
              <td className="py-4">FAM-8821</td>
              <td className="py-4">“小时候在那棵大槐树下...”</td>
              <td className="py-4"><span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold">已完成</span></td>
              <td className="py-4"><span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold">Safe</span></td>
              <td className="py-4 text-blue-500 font-bold cursor-pointer">详情</td>
            </tr>
            <tr className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
              <td className="py-4">FAM-9034</td>
              <td className="py-4">“那年的雪下得特别大...”</td>
              <td className="py-4"><span className="text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full text-xs font-bold">处理中</span></td>
              <td className="py-4"><span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold">Pending</span></td>
              <td className="py-4 text-blue-500 font-bold cursor-pointer">详情</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color = "text-slate-700", bg = "bg-white" }: any) {
  return (
    <div className={`p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 ${bg}`}>
      <div className={`p-2 rounded-xl bg-white shadow-sm`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-bold">{label}</p>
        <p className={`text-xl font-black ${color}`}>{value}</p>
      </div>
    </div>
  );
}
