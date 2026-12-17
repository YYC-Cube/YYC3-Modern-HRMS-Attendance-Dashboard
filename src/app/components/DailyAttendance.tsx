import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock, Search, Filter, Download, CheckCircle2, XCircle,
  AlertTriangle, MoreHorizontal, X, Calendar, ChevronLeft,
  ChevronRight, Users, UserCheck, UserX, Timer
} from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { exportCSV } from '../utils/export';

type AttendanceStatus = 'CheckedOut' | 'CheckedIn' | 'Absent' | 'Late';

interface Employee {
  id: string;
  code: string;
  name: string;
  shift: string;
  department: string;
  workType: string;
  location: string;
  status: AttendanceStatus;
  checkIn: string;
  checkOut: string;
  date: string;
  empType: string;
  site: string;
}

const allEmployees: Employee[] = [
  { id: 'EMP001', code: 'PG001', name: 'Rohit Gupta', shift: 'General', department: 'FINANCE & ACCOUNTS', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedOut', checkIn: '09:02', checkOut: '18:05', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP002', code: 'ACC011', name: 'Anilkumar Chatrkar', shift: 'General', department: 'HUMAN RESOURCES', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedIn', checkIn: '09:15', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP003', code: 'ESQ003', name: 'Sushil Kumar', shift: 'General', department: 'HUMAN RESOURCES', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'Late', checkIn: '10:22', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP004', code: 'PPT004', name: 'Prem Prakash Patitak', shift: 'General', department: 'IT DEPARTMENT', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedOut', checkIn: '08:58', checkOut: '17:55', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP005', code: 'SG019', name: 'Sunidya Cshikarn', shift: 'General', department: 'MANAGEMENT', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'Absent', checkIn: '--', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP006', code: 'RV021', name: 'Ravi Verma', shift: 'Morning', department: 'SALES', workType: 'FIELD', location: 'BRANCH-1', status: 'CheckedIn', checkIn: '08:30', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'BRANCH OFFICE 1' },
  { id: 'EMP007', code: 'NK022', name: 'Neha Kumari', shift: 'General', department: 'MARKETING', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedOut', checkIn: '09:10', checkOut: '18:00', date: '19/06/2026', empType: 'Contract', site: 'HEAD OFFICE' },
  { id: 'EMP008', code: 'AM023', name: 'Arun Mehta', shift: 'Evening', department: 'IT DEPARTMENT', workType: 'REMOTE', location: 'REMOTE', status: 'CheckedIn', checkIn: '14:00', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'REMOTE' },
  { id: 'EMP009', code: 'PS024', name: 'Priya Sharma', shift: 'General', department: 'FINANCE & ACCOUNTS', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'Late', checkIn: '10:45', checkOut: '--', date: '19/06/2026', empType: 'Part Time', site: 'HEAD OFFICE' },
  { id: 'EMP010', code: 'KJ025', name: 'Kiran Joshi', shift: 'General', department: 'OPERATIONS', workType: 'OFFICE', location: 'BRANCH-2', status: 'Absent', checkIn: '--', checkOut: '--', date: '19/06/2026', empType: 'Full Time', site: 'BRANCH OFFICE 2' },
  { id: 'EMP011', code: 'VR026', name: 'Vikram Rao', shift: 'Night', department: 'OPERATIONS', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedOut', checkIn: '22:00', checkOut: '06:10', date: '19/06/2026', empType: 'Full Time', site: 'HEAD OFFICE' },
  { id: 'EMP012', code: 'MS027', name: 'Meera Singh', shift: 'General', department: 'HUMAN RESOURCES', workType: 'OFFICE', location: 'HEAD OFFICE', status: 'CheckedIn', checkIn: '09:05', checkOut: '--', date: '19/06/2026', empType: 'Intern', site: 'HEAD OFFICE' },
];

const statusConfig = {
  CheckedOut: { label: 'Checked Out', icon: CheckCircle2, className: 'bg-teal-50 text-teal-700 border-teal-200', dotColor: 'bg-teal-500' },
  CheckedIn: { label: 'Checked In', icon: CheckCircle2, className: 'bg-blue-50 text-blue-700 border-blue-200', dotColor: 'bg-blue-500' },
  Absent: { label: 'Absent', icon: XCircle, className: 'bg-rose-50 text-rose-700 border-rose-200', dotColor: 'bg-rose-500' },
  Late: { label: 'Late', icon: AlertTriangle, className: 'bg-amber-50 text-amber-700 border-amber-200', dotColor: 'bg-amber-500' },
};

const deptColors: Record<string, string> = {
  'FINANCE & ACCOUNTS': 'from-violet-500 to-purple-600',
  'HUMAN RESOURCES': 'from-teal-500 to-cyan-600',
  'IT DEPARTMENT': 'from-indigo-500 to-blue-600',
  'MANAGEMENT': 'from-emerald-500 to-green-600',
  'SALES': 'from-amber-500 to-orange-500',
  'MARKETING': 'from-rose-500 to-pink-600',
  'OPERATIONS': 'from-slate-500 to-gray-600',
};

const ITEMS_PER_PAGE = 8;

export function DailyAttendance() {
  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ site: 'all', empType: 'all', shift: 'all', department: 'all', status: 'all', attendanceStatus: 'all' });
  const [pendingFilters, setPendingFilters] = useState({ ...filters });

  const filtered = allEmployees.filter(emp => {
    const matchSearch = emp.name.toLowerCase().includes(search.toLowerCase()) || emp.code.toLowerCase().includes(search.toLowerCase());
    const matchSite = filters.site === 'all' || emp.site === filters.site;
    const matchEmpType = filters.empType === 'all' || emp.empType === filters.empType;
    const matchShift = filters.shift === 'all' || emp.shift === filters.shift;
    const matchDept = filters.department === 'all' || emp.department === filters.department;
    const matchAttStatus = filters.attendanceStatus === 'all' || emp.status === filters.attendanceStatus;
    return matchSearch && matchSite && matchEmpType && matchShift && matchDept && matchAttStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const stats = {
    total: allEmployees.length,
    present: allEmployees.filter(e => e.status === 'CheckedIn' || e.status === 'CheckedOut').length,
    absent: allEmployees.filter(e => e.status === 'Absent').length,
    late: allEmployees.filter(e => e.status === 'Late').length,
  };

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const applyFilters = () => {
    setFilters({ ...pendingFilters });
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    const reset = { site: 'all', empType: 'all', shift: 'all', department: 'all', status: 'all', attendanceStatus: 'all' };
    setPendingFilters(reset);
    setFilters(reset);
    setIsFilterOpen(false);
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== 'all').length;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-5 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Daily Attendance</h1>
          <p className="text-slate-500 text-sm mt-0.5">Thursday, June 19, 2026 · Real-time tracking</p>
        </div>
        <Button onClick={() => exportCSV(filtered.map(emp => ({
          Name: emp.name, Code: emp.code, Department: emp.department,
          Shift: emp.shift, 'Work Type': emp.workType, Location: emp.location,
          Status: statusConfig[emp.status].label, 'Check In': emp.checkIn, 'Check Out': emp.checkOut,
          Date: emp.date, 'Emp Type': emp.empType, Site: emp.site,
        })), 'daily_attendance')} className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700 shadow-md gap-2 rounded-xl">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, icon: Users, color: 'from-slate-100 to-slate-200', text: 'text-slate-700', iconBg: 'from-slate-500 to-gray-600' },
          { label: 'Present', value: stats.present, icon: UserCheck, color: 'from-teal-50 to-cyan-50', text: 'text-teal-700', iconBg: 'from-teal-500 to-cyan-600' },
          { label: 'Absent', value: stats.absent, icon: UserX, color: 'from-rose-50 to-red-50', text: 'text-rose-700', iconBg: 'from-rose-500 to-red-600' },
          { label: 'Late', value: stats.late, icon: Timer, color: 'from-amber-50 to-orange-50', text: 'text-amber-700', iconBg: 'from-amber-500 to-orange-500' },
        ].map((s) => (
          <motion.div key={s.label} whileHover={{ y: -2 }} className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 border border-white/80 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
                <div className="text-sm text-slate-500 mt-0.5">{s.label}</div>
              </div>
              <div className={`w-10 h-10 bg-gradient-to-br ${s.iconBg} rounded-xl flex items-center justify-center text-white shadow-md`}>
                <s.icon className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-100">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search employee name or code..."
              className="pl-9 bg-slate-50 border-slate-200 rounded-xl focus:border-teal-400 focus:ring-teal-400/20"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setIsFilterOpen(true)}
            className={`gap-2 rounded-xl border-slate-200 hover:border-teal-400 hover:text-teal-600 transition-all ${activeFilterCount > 0 ? 'border-teal-400 text-teal-600 bg-teal-50' : ''}`}
          >
            <Filter className="w-4 h-4" />
            Filter
            {activeFilterCount > 0 && (
              <span className="bg-teal-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </Button>
          <div className="text-sm text-slate-500 ml-auto">{filtered.length} employees</div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-teal-50/30 border-b border-slate-100">
                {['#', 'Employee', 'Shift', 'Department', 'Work Type', 'Location', 'Status', 'Check In', 'Check Out', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="wait">
                {paginated.map((emp, idx) => {
                  const cfg = statusConfig[emp.status];
                  const IconComp = cfg.icon;
                  return (
                    <motion.tr
                      key={emp.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="border-b border-slate-50 hover:bg-teal-50/20 transition-colors group"
                    >
                      <td className="px-4 py-3">
                        <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center text-xs font-semibold text-slate-500">
                          {(currentPage - 1) * ITEMS_PER_PAGE + idx + 1}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-9 h-9 ring-2 ring-white shadow-sm">
                            <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department] || 'from-slate-400 to-gray-500'} text-white text-xs font-semibold`}>
                              {getInitials(emp.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold text-slate-800 text-sm">{emp.name}</div>
                            <div className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded mt-0.5 inline-block">{emp.code}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                          <Clock className="w-3.5 h-3.5 text-teal-500" />
                          {emp.shift}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">{emp.department}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">{emp.workType}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{emp.location}</td>
                      <td className="px-4 py-3">
                        <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${cfg.className}`}>
                          <IconComp className="w-3 h-3" />
                          {cfg.label}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${emp.checkIn !== '--' ? 'bg-teal-500' : 'bg-slate-300'}`} />
                          <span className="text-sm font-semibold text-slate-700">{emp.checkIn}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${emp.checkOut !== '--' ? 'bg-violet-500' : 'bg-slate-300'}`} />
                          <span className="text-sm font-semibold text-slate-700">{emp.checkOut}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
          <span className="text-sm text-slate-500">Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-8 h-8 p-0 rounded-lg">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
              <Button key={p} variant={currentPage === p ? 'default' : 'outline'} size="sm"
                className={`w-8 h-8 p-0 rounded-lg ${currentPage === p ? 'bg-teal-500 hover:bg-teal-600 border-teal-500' : ''}`}
                onClick={() => setCurrentPage(p)}>
                {p}
              </Button>
            ))}
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-8 h-8 p-0 rounded-lg">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40" onClick={() => setIsFilterOpen(false)} />
            <motion.div initial={{ x: 420 }} animate={{ x: 0 }} exit={{ x: 420 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div>
                  <h2 className="font-semibold text-slate-800">Filters</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Refine attendance view</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsFilterOpen(false)} className="w-8 h-8 p-0 rounded-lg">
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex-1 p-5 space-y-5 overflow-y-auto">
                {[
                  { label: 'Site', key: 'site', options: [['all', 'All Sites'], ['HEAD OFFICE', 'Head Office'], ['BRANCH OFFICE 1', 'Branch Office 1'], ['BRANCH OFFICE 2', 'Branch Office 2'], ['REMOTE', 'Remote']] },
                  { label: 'Employee Type', key: 'empType', options: [['all', 'All Types'], ['Full Time', 'Full Time'], ['Part Time', 'Part Time'], ['Contract', 'Contract'], ['Intern', 'Intern']] },
                  { label: 'Shift', key: 'shift', options: [['all', 'All Shifts'], ['General', 'General'], ['Morning', 'Morning'], ['Evening', 'Evening'], ['Night', 'Night']] },
                  { label: 'Department', key: 'department', options: [['all', 'All Departments'], ['FINANCE & ACCOUNTS', 'Finance & Accounts'], ['HUMAN RESOURCES', 'Human Resources'], ['IT DEPARTMENT', 'IT Department'], ['MANAGEMENT', 'Management'], ['SALES', 'Sales'], ['MARKETING', 'Marketing'], ['OPERATIONS', 'Operations']] },
                  { label: 'Attendance Status', key: 'attendanceStatus', options: [['all', 'All Status'], ['CheckedIn', 'Checked In'], ['CheckedOut', 'Checked Out'], ['Absent', 'Absent'], ['Late', 'Late']] },
                ].map((f) => (
                  <div key={f.key} className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                    <Select value={pendingFilters[f.key as keyof typeof pendingFilters]} onValueChange={v => setPendingFilters(p => ({ ...p, [f.key]: v }))}>
                      <SelectTrigger className="rounded-xl border-slate-200 focus:border-teal-400 focus:ring-teal-400/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {f.options.map(([val, lbl]) => (
                          <SelectItem key={val} value={val}>{lbl}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>

              <div className="p-5 border-t border-slate-100 flex gap-3">
                <Button variant="outline" onClick={resetFilters} className="flex-1 rounded-xl border-slate-200">Reset</Button>
                <Button onClick={applyFilters} className="flex-1 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700">
                  Apply Filters
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
