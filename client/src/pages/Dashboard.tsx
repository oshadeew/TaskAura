import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CheckCircle, Clock, ListTodo, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('http://localhost:5002/api/tasks/analytics', {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        setStats(data);
      } catch (error) {
        console.error('Error fetching analytics', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchStats();
  }, [user]);

  if (loading) return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-6 py-1"><div className="h-2 bg-[var(--border)] rounded"></div><div className="space-y-3"><div className="grid grid-cols-3 gap-4"><div className="h-2 bg-[var(--border)] rounded col-span-2"></div><div className="h-2 bg-[var(--border)] rounded col-span-1"></div></div><div className="h-2 bg-[var(--border)] rounded"></div></div></div></div>;

  const pieData = [
    { name: 'Completed', value: stats?.completedTasks || 0 },
    { name: 'Pending', value: stats?.pendingTasks || 0 },
  ];
  const COLORS = ['#10b981', '#6366f1']; // Green and Indigo

  // Mock data for the AreaChart (Productivity over the week)
  const areaData = [
    { name: 'Mon', tasks: 2 },
    { name: 'Tue', tasks: 3 },
    { name: 'Wed', tasks: 1 },
    { name: 'Thu', tasks: 5 },
    { name: 'Fri', tasks: 4 },
    { name: 'Sat', tasks: 6 },
    { name: 'Sun', tasks: 2 },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Tasks" value={stats?.totalTasks || 0} icon={<ListTodo size={24} />} color="text-blue-500" bg="bg-blue-50 dark:bg-blue-900/20" />
        <StatCard title="Completed" value={stats?.completedTasks || 0} icon={<CheckCircle size={24} />} color="text-green-500" bg="bg-green-50 dark:bg-green-900/20" />
        <StatCard title="Due Today" value={stats?.tasksDueToday || 0} icon={<Clock size={24} />} color="text-orange-500" bg="bg-orange-50 dark:bg-orange-900/20" />
        <StatCard title="Completion Rate" value={`${stats?.completionRate || 0}%`} icon={<TrendingUp size={24} />} color="text-indigo-500" bg="bg-indigo-50 dark:bg-indigo-900/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[var(--surface)] p-6 rounded-2xl shadow-[var(--box-shadow-soft)] border border-[var(--border)]">
          <h3 className="text-lg font-semibold mb-6">Productivity (This Week)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-muted)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--box-shadow-hover)' }} />
                <Area type="monotone" dataKey="tasks" stroke="var(--primary)" fillOpacity={1} fill="url(#colorTasks)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--surface)] p-6 rounded-2xl shadow-[var(--box-shadow-soft)] border border-[var(--border)] flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-6 self-start">Task Distribution</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--box-shadow-hover)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-4">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-sm font-medium">Completed</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-indigo-500"></div><span className="text-sm font-medium">Pending</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, bg }: any) {
  return (
    <div className="bg-[var(--surface)] p-6 rounded-2xl shadow-[var(--box-shadow-soft)] border border-[var(--border)] flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bg} ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-[var(--text-muted)] font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}
