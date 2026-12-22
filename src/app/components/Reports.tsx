import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp, Download, Calendar, Users, BarChart2,
  PieChart as PieChartIcon, Filter
} from 'lucide-react';
import { exportCSV } from '../utils/export';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area
} from 'recharts';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const deptAttendance = [
  { dept: 'Finance', present: 18, absent: 2, late: 1 },
  { dept: 'HR', present: 14, absent: 1, late: 2 },
  { dept: 'IT', present: 22, absent: 3, late: 4 },
  { dept: 'Mgmt', present: 8, absent: 0, late: 0 },
  { dept: 'Sales', present: 31, absent: 5, late: 3 },
  { dept: 'Marketing', present: 12, absent: 2, late: 1 },
  { dept: 'Ops', present: 28, absent: 4, late: 3 },
];

const monthlyAttendance = [
  { month: 'Jan', rate: 88, present: 128, absent: 18 },
  { month: 'Feb', rate: 91, present: 136, absent: 13 },
  { month: 'Mar', rate: 87, present: 130, absent: 19 },
  { month: 'Apr', rate: 93, present: 139, absent: 10 },
  { month: 'May', rate: 89, present: 133, absent: 16 },
  { month: 'Jun', rate: 92, present: 138, absent: 12 },
];

const leaveData = [
  { name: 'Casual Leave', value: 45, color: '#14b8a6' },
  { name: 'Sick Leave', value: 32, color: '#8b5cf6' },
  { name: 'Earned Leave', value: 28, color: '#f59e0b' },
  { name: 'LWP', value: 12, color: '#f43f5e' },
  { name: 'Others', value: 8, color: '#94a3b8' },
];

const projectHealth = [
  { name: 'ERP Integration', progress: 68, budget: 100, spent: 68, status: 'Active' },
  { name: 'Mobile Redesign', progress: 42, budget: 100, spent: 42, status: 'Active' },
  { name: 'Analytics Platform', progress: 25, budget: 100, spent: 25, status: 'Delayed' },
  { name: 'HR Portal v2', progress: 100, budget: 100, spent: 96, status: 'Completed' },
  { name: 'Cloud Migration', progress: 15, budget: 100, spent: 15, status: 'On Hold' },
];

const invoiceTrend = [
  { month: 'Jan', invoiced: 420000, collected: 380000 },
  { month: 'Feb', invoiced: 280000, collected: 280000 },
  { month: 'Mar', invoiced: 550000, collected: 420000 },
  { month: 'Apr', invoiced: 380000, collected: 350000 },
  { month: 'May', invoiced: 620000, collected: 580000 },
  { month: 'Jun', invoiced: 755000, collected: 300000 },
];

type ReportTab = 'attendance' | 'leave' | 'projects' | 'invoicing';

const tabs: { key: ReportTab; label: string; icon: React.ReactNode }[] = [
  { key: 'attendance', label: 'Attendance', icon: <Users className="w-4 h-4" /> },
  { key: 'leave', label: 'Leave', icon: <Calendar className="w-4 h-4" /> },
  { key: 'projects', label: 'Projects', icon: <BarChart2 className="w-4 h-4" /> },
  { key: 'invoicing', label: 'Invoicing', icon: <TrendingUp className="w-4 h-4" /> },
];

const statusColors: Record<string, string> = {
  Active: '#14b8a6',
  Completed: '#8b5cf6',
  Delayed: '#f43f5e',
  'On Hold': '#f59e0b',
};

const fmt = (n: number) => `₹${(n / 1000).toFixed(0)}K`;

export function Reports() {
  const [activeTab, setActiveTab] = useState<ReportTab>('attendance');
  const [period, setPeriod] = useState('june-2026');

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-0.5">Comprehensive insights across all modules</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-40 rounded-xl border-slate-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="june-2026">June 2026</SelectItem>
              <SelectItem value="may-2026">May 2026</SelectItem>
              <SelectItem value="apr-2026">April 2026</SelectItem>
              <SelectItem value="q2-2026">Q2 2026</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => {
            if (activeTab === 'attendance') exportCSV(monthlyAttendance.map(r => ({ Month: r.month, 'Attendance Rate (%)': r.rate, Present: r.present, Absent: r.absent })), 'attendance_report');
            else if (activeTab === 'leave') exportCSV(leaveData.map(r => ({ 'Leave Type': r.name, Days: r.value })), 'leave_report');
            else if (activeTab === 'projects') exportCSV(projectHealth.map(r => ({ Project: r.name, 'Progress (%)': r.progress, 'Budget Used (%)': r.spent, Status: r.status })), 'projects_report');
            else exportCSV(invoiceTrend.map(r => ({ Month: r.month, Invoiced: r.invoiced, Collected: r.collected })), 'invoicing_report');
          }} className="gap-2 rounded-xl border-slate-200">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`relative flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === tab.key ? 'text-teal-600' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {tab.icon} {tab.label}
              {activeTab === tab.key && <motion.div layoutId="reportTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500" />}
            </button>
          ))}
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'attendance' && (
              <motion.div key="att" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-6">
                {/* KPIs */}
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Avg Attendance Rate', value: '92%', sub: '+1.2% vs last month', color: 'text-teal-600' },
                    { label: 'Total Present Days', value: '138', sub: 'June 2026', color: 'text-violet-600' },
                    { label: 'Total Absent Days', value: '12', sub: 'June 2026', color: 'text-rose-600' },
                    { label: 'Late Arrivals', value: '14', sub: '-3 vs last month', color: 'text-amber-600' },
                  ].map(kpi => (
                    <div key={kpi.label} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <div className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</div>
                      <div className="text-sm text-slate-700 font-medium mt-0.5">{kpi.label}</div>
                      <div className="text-xs text-slate-400 mt-1">{kpi.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-4">Department-wise Attendance</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={deptAttendance} barGap={2}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                        <Bar dataKey="present" name="Present" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="absent" name="Absent" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="late" name="Late" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-4">Monthly Attendance Trend</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <AreaChart data={monthlyAttendance}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis domain={[80, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                        <Area type="monotone" dataKey="rate" name="Rate %" stroke="#14b8a6" fill="#14b8a620" strokeWidth={2.5} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'leave' && (
              <motion.div key="leave" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-4">Leave Type Distribution</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <PieChart>
                        <Pie data={leaveData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                          {leaveData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-4">Leave Summary</h3>
                    <div className="space-y-3">
                      {leaveData.map(d => (
                        <div key={d.name} className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full shrink-0" style={{ background: d.color }} />
                          <div className="flex-1">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-700 font-medium">{d.name}</span>
                              <span className="font-bold text-slate-800">{d.value} days</span>
                            </div>
                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${(d.value / 125) * 100}%`, background: d.color }} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                      <div className="text-2xl font-bold text-amber-700">125</div>
                      <div className="text-sm text-amber-600 font-medium">Total leave days taken</div>
                      <div className="text-xs text-amber-500 mt-1">Across 164 employees · June 2026</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'projects' && (
              <motion.div key="projects" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-6">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Active', value: 2, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: 'Completed', value: 1, color: 'text-violet-600', bg: 'bg-violet-50' },
                    { label: 'Delayed', value: 1, color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'On Hold', value: 1, color: 'text-amber-600', bg: 'bg-amber-50' },
                  ].map(s => (
                    <div key={s.label} className={`${s.bg} rounded-xl p-4 border border-white/80`}>
                      <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
                      <div className="text-sm text-slate-600 mt-0.5">{s.label} Projects</div>
                    </div>
                  ))}
                </div>
                <h3 className="font-semibold text-slate-800">Project Health Overview</h3>
                <div className="space-y-3">
                  {projectHealth.map(p => (
                    <div key={p.name} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-slate-800 text-sm">{p.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold" style={{ color: statusColors[p.status] }}>{p.status}</span>
                          <span className="text-sm font-bold text-slate-700">{p.progress}%</span>
                        </div>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${p.progress}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ background: statusColors[p.status] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'invoicing' && (
              <motion.div key="invoicing" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Total Invoiced (YTD)', value: '₹30,05,000', sub: 'January – June 2026', color: 'text-slate-700' },
                    { label: 'Total Collected', value: '₹23,10,000', sub: '76.9% collection rate', color: 'text-teal-600' },
                    { label: 'Outstanding', value: '₹6,95,000', sub: 'Pending + Overdue', color: 'text-rose-600' },
                  ].map(k => (
                    <div key={k.label} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <div className={`text-xl font-bold ${k.color}`}>{k.value}</div>
                      <div className="text-sm text-slate-700 font-medium mt-0.5">{k.label}</div>
                      <div className="text-xs text-slate-400 mt-1">{k.sub}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-4">Invoiced vs Collected (₹)</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={invoiceTrend} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} formatter={(v) => fmt(v as number)} />
                      <Bar dataKey="invoiced" name="Invoiced" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="collected" name="Collected" fill="#14b8a6" radius={[6, 6, 0, 0]} />
                      <Legend />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
