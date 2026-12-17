import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar, Plus, Search, CheckCircle2, XCircle, Clock,
  Filter, Eye, ChevronDown, User, FileText, Download
} from 'lucide-react';
import { exportCSV } from '../utils/export';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ApplyLeaveModal } from './ApplyLeaveModal';

type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';
type LeaveType = 'Casual' | 'Sick' | 'Earned' | 'LWP' | 'Maternity' | 'Paternity';

interface LeaveRequest {
  id: string;
  employee: string;
  code: string;
  dept: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

const leaveRequests: LeaveRequest[] = [
  { id: 'LV001', employee: 'Rohit Gupta', code: 'PG001', dept: 'Finance', leaveType: 'Casual', fromDate: '20 Jun 2026', toDate: '21 Jun 2026', days: 2, reason: 'Personal work', status: 'Pending', appliedOn: '17 Jun 2026' },
  { id: 'LV002', employee: 'Sunidya Cshikarn', code: 'SG019', dept: 'Management', leaveType: 'Sick', fromDate: '19 Jun 2026', toDate: '19 Jun 2026', days: 1, reason: 'Fever and cold', status: 'Approved', appliedOn: '18 Jun 2026' },
  { id: 'LV003', employee: 'Neha Kumari', code: 'NK022', dept: 'Marketing', leaveType: 'Earned', fromDate: '25 Jun 2026', toDate: '28 Jun 2026', days: 4, reason: 'Family vacation', status: 'Approved', appliedOn: '10 Jun 2026' },
  { id: 'LV004', employee: 'Kiran Joshi', code: 'KJ025', dept: 'Operations', leaveType: 'Casual', fromDate: '22 Jun 2026', toDate: '22 Jun 2026', days: 1, reason: 'Medical appointment', status: 'Rejected', appliedOn: '18 Jun 2026' },
  { id: 'LV005', employee: 'Priya Sharma', code: 'PS024', dept: 'Finance', leaveType: 'Sick', fromDate: '24 Jun 2026', toDate: '25 Jun 2026', days: 2, reason: 'Viral infection', status: 'Pending', appliedOn: '19 Jun 2026' },
  { id: 'LV006', employee: 'Arun Mehta', code: 'AM023', dept: 'IT', leaveType: 'Earned', fromDate: '01 Jul 2026', toDate: '07 Jul 2026', days: 7, reason: 'Annual vacation', status: 'Pending', appliedOn: '15 Jun 2026' },
];

const leaveBalance = [
  { type: 'Casual Leave', total: 12, used: 4, pending: 2, available: 6, color: '#14b8a6' },
  { type: 'Sick Leave', total: 10, used: 2, pending: 0, available: 8, color: '#8b5cf6' },
  { type: 'Earned Leave', total: 21, used: 8, pending: 4, available: 9, color: '#f59e0b' },
  { type: 'LWP', total: 0, used: 1, pending: 0, available: 0, color: '#f43f5e' },
];

const statusConfig: Record<LeaveStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Pending: { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <Clock className="w-3.5 h-3.5" /> },
  Approved: { color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  Rejected: { color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: <XCircle className="w-3.5 h-3.5" /> },
};

const leaveTypeColors: Record<LeaveType, string> = {
  Casual: 'text-teal-600 bg-teal-50',
  Sick: 'text-violet-600 bg-violet-50',
  Earned: 'text-amber-600 bg-amber-50',
  LWP: 'text-rose-600 bg-rose-50',
  Maternity: 'text-pink-600 bg-pink-50',
  Paternity: 'text-blue-600 bg-blue-50',
};

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

export function LeaveManagement() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | 'all'>('all');
  const [requests, setRequests] = useState(leaveRequests);
  const [applyOpen, setApplyOpen] = useState(false);

  const filtered = requests.filter(r =>
    (statusFilter === 'all' || r.status === statusFilter) &&
    r.employee.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id: string, status: LeaveStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const stats = {
    pending: requests.filter(r => r.status === 'Pending').length,
    approved: requests.filter(r => r.status === 'Approved').length,
    rejected: requests.filter(r => r.status === 'Rejected').length,
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Leave Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">Review and manage employee leave requests</p>
        </div>
        <Button variant="outline" onClick={() => exportCSV(requests.map(r => ({
          Employee: r.employee, Code: r.code, Department: r.dept,
          'Leave Type': r.leaveType, 'From Date': r.fromDate, 'To Date': r.toDate,
          Days: r.days, Reason: r.reason, Status: r.status, 'Applied On': r.appliedOn,
        })), 'leave_requests')} className="gap-2 rounded-xl border-slate-200">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
        <Button onClick={() => setApplyOpen(true)} className="bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-md gap-2 rounded-xl">
          <Plus className="w-4 h-4" /> Apply Leave
        </Button>
      </div>

      {/* Leave Balance Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 className="font-semibold text-slate-800 mb-4">Leave Balance (Current Year)</h2>
        <div className="grid grid-cols-4 gap-4">
          {leaveBalance.map(lb => (
            <div key={lb.type} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">{lb.type}</span>
                <span className="text-xs text-slate-400">of {lb.total}</span>
              </div>
              <div className="text-2xl font-bold mb-2" style={{ color: lb.color }}>{lb.available}</div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(lb.available / Math.max(lb.total, 1)) * 100}%`, background: lb.color }} />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                <span>Used: {lb.used}</span>
                <span>Pending: {lb.pending}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats + Filter */}
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          {(['all', 'Pending', 'Approved', 'Rejected'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`text-sm px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                statusFilter === s
                  ? s === 'all' ? 'bg-slate-800 text-white' :
                    s === 'Pending' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    s === 'Approved' ? 'bg-teal-100 text-teal-700 border border-teal-200' :
                    'bg-rose-100 text-rose-700 border border-rose-200'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}>
              {s === 'all' ? 'All Requests' : s}
              {s !== 'all' && <span className="text-xs font-bold">{stats[s.toLowerCase() as keyof typeof stats]}</span>}
            </button>
          ))}
        </div>
        <div className="relative ml-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="pl-9 rounded-xl border-slate-200 w-56" />
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-amber-50/30 border-b border-slate-100">
              {['Employee', 'Leave Type', 'From', 'To', 'Days', 'Reason', 'Applied On', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((req, i) => {
                const cfg = statusConfig[req.status];
                return (
                  <motion.tr key={req.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-slate-50 hover:bg-amber-50/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-br from-amber-400 to-orange-500 text-white text-xs font-bold">
                            {getInitials(req.employee)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm font-semibold text-slate-800">{req.employee}</div>
                          <div className="text-xs text-slate-400">{req.dept}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${leaveTypeColors[req.leaveType]}`}>{req.leaveType}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{req.fromDate}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{req.toDate}</td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-slate-800 text-sm">{req.days}d</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 max-w-[140px] truncate">{req.reason}</td>
                    <td className="px-4 py-3 text-xs text-slate-400">{req.appliedOn}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${cfg.bg} ${cfg.color}`}>
                        {cfg.icon} {req.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {req.status === 'Pending' && (
                        <div className="flex items-center gap-1.5">
                          <Button size="sm" onClick={() => updateStatus(req.id, 'Approved')}
                            className="h-7 px-3 text-xs bg-teal-500 hover:bg-teal-600 text-white rounded-lg">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => updateStatus(req.id, 'Rejected')}
                            className="h-7 px-3 text-xs border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg">
                            Reject
                          </Button>
                        </div>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <ApplyLeaveModal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        onSubmit={data => {
          const days = data.fromDate && data.toDate
            ? Math.max(1, Math.round((new Date(data.toDate).getTime() - new Date(data.fromDate).getTime()) / 86400000) + 1)
            : 1;
          const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
          setRequests(prev => [...prev, {
            id: `LV${Date.now()}`,
            employee: data.employee || 'Admin User',
            code: 'ADM000', dept: 'Admin',
            leaveType: data.leaveType as LeaveType,
            fromDate: data.fromDate, toDate: data.toDate, days,
            reason: data.reason, status: 'Pending', appliedOn: today,
          }]);
          setApplyOpen(false);
        }}
      />
    </motion.div>
  );
}
