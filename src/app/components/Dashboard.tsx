import { motion } from 'motion/react';
import {
  Users, Clock, UserCheck, UserX, TrendingUp, FolderKanban,
  Receipt, AlertCircle, ArrowUpRight, ArrowDownRight, Calendar,
  CheckCircle2, Activity
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

const attendanceData = [
  { day: 'Mon', present: 142, absent: 12, late: 8 },
  { day: 'Tue', present: 138, absent: 16, late: 10 },
  { day: 'Wed', present: 151, absent: 8, late: 5 },
  { day: 'Thu', present: 145, absent: 14, late: 7 },
  { day: 'Fri', present: 133, absent: 20, late: 11 },
  { day: 'Sat', present: 62, absent: 5, late: 2 },
];

const projectStatusData = [
  { name: 'Active', value: 12, color: '#14b8a6' },
  { name: 'Completed', value: 8, color: '#6366f1' },
  { name: 'On Hold', value: 3, color: '#f59e0b' },
  { name: 'Delayed', value: 2, color: '#ef4444' },
];

const monthlyTrend = [
  { month: 'Mar', rate: 88 }, { month: 'Apr', rate: 91 },
  { month: 'May', rate: 87 }, { month: 'Jun', rate: 93 },
  { month: 'Jul', rate: 89 }, { month: 'Aug', rate: 92 },
];

const recentActivity = [
  { id: 1, type: 'checkin', employee: 'Rohit Gupta', dept: 'Finance', time: '09:02 AM', color: 'teal' },
  { id: 2, type: 'project', label: 'Project Alpha delivery updated', time: '09:15 AM', color: 'violet' },
  { id: 3, type: 'invoice', label: 'Invoice #INV-2024-041 marked paid', time: '09:28 AM', color: 'emerald' },
  { id: 4, type: 'leave', employee: 'Sunidya Cshikarn', label: 'Leave request approved', time: '10:00 AM', color: 'amber' },
  { id: 5, type: 'checkin', employee: 'Prem Prakash', dept: 'IT', time: '10:14 AM', color: 'teal' },
  { id: 6, type: 'project', label: 'Project Beta milestone reached', time: '10:45 AM', color: 'violet' },
];

type Page = 'dashboard' | 'daily-attendance' | 'monthly-attendance' | 'attendance-regularization' | 'leave' | 'projects' | 'invoicing' | 'reports' | 'payroll' | 'settings';

const statCards = [
  { label: 'Total Employees', value: '164', change: '+3', up: true, icon: <Users className="w-5 h-5" />, gradient: 'from-violet-500 to-purple-600', bg: 'from-violet-50 to-purple-50', border: 'border-violet-200', page: 'reports' as Page },
  { label: 'Present Today', value: '142', change: '+5%', up: true, icon: <UserCheck className="w-5 h-5" />, gradient: 'from-teal-500 to-cyan-600', bg: 'from-teal-50 to-cyan-50', border: 'border-teal-200', page: 'daily-attendance' as Page },
  { label: 'Absent Today', value: '12', change: '-2', up: false, icon: <UserX className="w-5 h-5" />, gradient: 'from-rose-500 to-red-600', bg: 'from-rose-50 to-red-50', border: 'border-rose-200', page: 'daily-attendance' as Page },
  { label: 'On Leave', value: '10', change: '+1', up: true, icon: <Clock className="w-5 h-5" />, gradient: 'from-amber-500 to-orange-500', bg: 'from-amber-50 to-orange-50', border: 'border-amber-200', page: 'leave' as Page },
  { label: 'Active Projects', value: '12', change: '+2', up: true, icon: <FolderKanban className="w-5 h-5" />, gradient: 'from-indigo-500 to-blue-600', bg: 'from-indigo-50 to-blue-50', border: 'border-indigo-200', page: 'projects' as Page },
  { label: 'Pending Invoices', value: '7', change: '-3', up: false, icon: <Receipt className="w-5 h-5" />, gradient: 'from-emerald-500 to-green-600', bg: 'from-emerald-50 to-green-50', border: 'border-emerald-200', page: 'invoicing' as Page },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export function Dashboard({ onNavigate }: { onNavigate?: (page: Page) => void }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Good morning, Admin 👋</h1>
          <p className="text-slate-500 mt-0.5">Here's what's happening across your organization today.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm">
          <Calendar className="w-4 h-4 text-teal-600" />
          <span className="text-sm font-medium text-slate-700">Thursday, Jun 19, 2026</span>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -3, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.12)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={() => onNavigate?.(stat.page)}
            className={`bg-gradient-to-br ${stat.bg} border ${stat.border} rounded-2xl p-4 cursor-pointer`}
          >
            <div className={`w-9 h-9 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center text-white shadow-md mb-3`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
            <div className="text-xs text-slate-500 mt-0.5 leading-tight">{stat.label}</div>
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${stat.up ? 'text-teal-600' : 'text-rose-500'}`}>
              {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {stat.change} this week
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Bar Chart */}
        <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-slate-800">Weekly Attendance</h2>
              <p className="text-xs text-slate-500 mt-0.5">Present vs Absent vs Late</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-teal-500" /> Present</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-500" /> Absent</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-amber-500" /> Late</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceData} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="present" fill="#14b8a6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="absent" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              <Bar dataKey="late" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Project Status Pie */}
        <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-slate-800">Project Status</h2>
            <p className="text-xs text-slate-500 mt-0.5">25 total projects</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={projectStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {projectStatusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {projectStatusData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-slate-600">{d.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{d.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend */}
        <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-slate-800">Attendance Rate Trend</h2>
              <p className="text-xs text-slate-500 mt-0.5">Last 6 months (%)</p>
            </div>
            <div className="bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-teal-200">
              92% this month
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="rate" stroke="#14b8a6" strokeWidth={2.5} dot={{ fill: '#14b8a6', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800">Recent Activity</h2>
            <Activity className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  act.color === 'teal' ? 'bg-teal-100' :
                  act.color === 'violet' ? 'bg-violet-100' :
                  act.color === 'emerald' ? 'bg-emerald-100' : 'bg-amber-100'
                }`}>
                  {act.type === 'checkin' ? <UserCheck className={`w-3.5 h-3.5 ${act.color === 'teal' ? 'text-teal-600' : 'text-violet-600'}`} /> :
                   act.type === 'invoice' ? <Receipt className="w-3.5 h-3.5 text-emerald-600" /> :
                   act.type === 'leave' ? <Calendar className="w-3.5 h-3.5 text-amber-600" /> :
                   <FolderKanban className="w-3.5 h-3.5 text-violet-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 leading-tight">
                    {act.employee ? `${act.employee} checked in` : act.label}
                  </p>
                  {act.dept && <p className="text-xs text-slate-400">{act.dept}</p>}
                  <p className="text-xs text-slate-400 mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
