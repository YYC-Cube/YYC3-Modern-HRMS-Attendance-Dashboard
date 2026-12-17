import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  RefreshCw, Plus, Search, CheckCircle2, XCircle, Clock,
  X, Calendar, ChevronLeft, ChevronRight, Download
} from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { exportCSV } from '../utils/export';

type RegStatus = 'Pending' | 'Approved' | 'Rejected';

interface RegRequest {
  id: string;
  employee: string;
  code: string;
  dept: string;
  date: string;
  loggedIn: string;
  loggedOut: string;
  requestedIn: string;
  requestedOut: string;
  reason: string;
  status: RegStatus;
  appliedOn: string;
}

const mockRequests: RegRequest[] = [
  { id: 'REG001', employee: 'Rohit Gupta', code: 'PG001', dept: 'Finance', date: '15 Jun 2026', loggedIn: '09:45', loggedOut: '18:30', requestedIn: '09:00', requestedOut: '18:30', reason: 'Forgot to punch in at gate, security can verify', status: 'Pending', appliedOn: '16 Jun 2026' },
  { id: 'REG002', employee: 'Sushil Kumar', code: 'ESQ003', dept: 'HR', date: '12 Jun 2026', loggedIn: '--', loggedOut: '--', requestedIn: '09:15', requestedOut: '18:00', reason: 'Biometric machine malfunction on that day', status: 'Approved', appliedOn: '13 Jun 2026' },
  { id: 'REG003', employee: 'Priya Sharma', code: 'PS024', dept: 'Finance', date: '10 Jun 2026', loggedIn: '10:55', loggedOut: '19:00', requestedIn: '09:00', requestedOut: '19:00', reason: 'Had client meeting outside office until 10:45', status: 'Pending', appliedOn: '11 Jun 2026' },
  { id: 'REG004', employee: 'Kiran Joshi', code: 'KJ025', dept: 'Operations', date: '08 Jun 2026', loggedIn: '09:00', loggedOut: '--', requestedIn: '09:00', requestedOut: '18:00', reason: 'Forgot to punch out, left from back gate', status: 'Approved', appliedOn: '09 Jun 2026' },
  { id: 'REG005', employee: 'Neha Kumari', code: 'NK022', dept: 'Marketing', date: '05 Jun 2026', loggedIn: '--', loggedOut: '--', requestedIn: '09:00', requestedOut: '18:00', reason: 'Worked from client site, attendance not captured', status: 'Rejected', appliedOn: '06 Jun 2026' },
  { id: 'REG006', employee: 'Arun Mehta', code: 'AM023', dept: 'IT', date: '17 Jun 2026', loggedIn: '14:30', loggedOut: '22:00', requestedIn: '14:00', requestedOut: '22:00', reason: 'System time mismatch, actual punch was at 14:00', status: 'Pending', appliedOn: '18 Jun 2026' },
  { id: 'REG007', employee: 'Vikram Rao', code: 'VR026', dept: 'Operations', date: '16 Jun 2026', loggedIn: '22:15', loggedOut: '06:00', requestedIn: '22:00', requestedOut: '06:00', reason: 'Night shift, entry register shows 22:00', status: 'Pending', appliedOn: '17 Jun 2026' },
];

const statusConfig: Record<RegStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Pending: { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <Clock className="w-3.5 h-3.5" /> },
  Approved: { color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  Rejected: { color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: <XCircle className="w-3.5 h-3.5" /> },
};

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

const ITEMS_PER_PAGE = 6;

export function AttendanceRegularization() {
  const [requests, setRequests] = useState(mockRequests);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<RegStatus | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newReq, setNewReq] = useState({ employee: '', date: '', requestedIn: '', requestedOut: '', reason: '' });

  const filtered = requests.filter(r =>
    (statusFilter === 'all' || r.status === statusFilter) &&
    r.employee.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const updateStatus = (id: string, status: RegStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const submitNew = () => {
    if (!newReq.employee || !newReq.date) return;
    const req: RegRequest = {
      id: `REG${Date.now()}`,
      employee: newReq.employee,
      code: 'NEW',
      dept: 'General',
      date: newReq.date,
      loggedIn: '--',
      loggedOut: '--',
      requestedIn: newReq.requestedIn,
      requestedOut: newReq.requestedOut,
      reason: newReq.reason,
      status: 'Pending',
      appliedOn: '19 Jun 2026',
    };
    setRequests(prev => [req, ...prev]);
    setNewReq({ employee: '', date: '', requestedIn: '', requestedOut: '', reason: '' });
    setShowNewModal(false);
  };

  const handleExport = () => {
    exportCSV(filtered.map(r => ({
      'Employee': r.employee, 'Code': r.code, 'Department': r.dept,
      'Date': r.date, 'Logged In': r.loggedIn, 'Logged Out': r.loggedOut,
      'Requested In': r.requestedIn, 'Requested Out': r.requestedOut,
      'Reason': r.reason, 'Status': r.status, 'Applied On': r.appliedOn,
    })), 'attendance_regularization');
  };

  const stats = {
    pending: requests.filter(r => r.status === 'Pending').length,
    approved: requests.filter(r => r.status === 'Approved').length,
    rejected: requests.filter(r => r.status === 'Rejected').length,
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Attendance Regularization</h1>
          <p className="text-slate-500 text-sm mt-0.5">Review and approve missed punch corrections</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExport} className="gap-2 rounded-xl border-slate-200">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button onClick={() => setShowNewModal(true)} className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700 shadow-md gap-2 rounded-xl">
            <Plus className="w-4 h-4" /> New Request
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending Review', value: stats.pending, color: 'from-amber-50 to-orange-50', text: 'text-amber-700', dot: 'bg-amber-500' },
          { label: 'Approved', value: stats.approved, color: 'from-teal-50 to-cyan-50', text: 'text-teal-700', dot: 'bg-teal-500' },
          { label: 'Rejected', value: stats.rejected, color: 'from-rose-50 to-red-50', text: 'text-rose-700', dot: 'bg-rose-500' },
        ].map(s => (
          <motion.div key={s.label} whileHover={{ y: -2 }} className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 border border-white/80 shadow-sm flex items-center gap-4`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.dot} bg-opacity-20`}>
              <div className={`w-3 h-3 rounded-full ${s.dot}`} />
            </div>
            <div>
              <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
              <div className="text-sm text-slate-500 mt-0.5">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search employee..." className="pl-9 rounded-xl border-slate-200 w-56" />
        </div>
        <div className="flex gap-2">
          {(['all', 'Pending', 'Approved', 'Rejected'] as const).map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setCurrentPage(1); }}
              className={`text-sm px-3 py-1.5 rounded-xl font-medium transition-all ${
                statusFilter === s
                  ? s === 'all' ? 'bg-slate-800 text-white' :
                    s === 'Pending' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    s === 'Approved' ? 'bg-teal-100 text-teal-700 border border-teal-200' :
                    'bg-rose-100 text-rose-700 border border-rose-200'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}>{s === 'all' ? 'All' : s}</button>
          ))}
        </div>
        <span className="ml-auto text-sm text-slate-500">{filtered.length} requests</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-teal-50/30 border-b border-slate-100">
                {['Employee', 'Date', 'Logged In/Out', 'Requested In/Out', 'Reason', 'Applied', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {paginated.map((req, i) => {
                  const cfg = statusConfig[req.status];
                  return (
                    <motion.tr key={req.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                      className="border-b border-slate-50 hover:bg-teal-50/10 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gradient-to-br from-teal-400 to-cyan-500 text-white text-xs font-bold">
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
                        <div className="flex items-center gap-1.5 text-sm text-slate-700">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />{req.date}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs space-y-0.5">
                          <div className="text-slate-500">In: <span className="font-semibold text-slate-700">{req.loggedIn}</span></div>
                          <div className="text-slate-500">Out: <span className="font-semibold text-slate-700">{req.loggedOut}</span></div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs space-y-0.5">
                          <div className="text-teal-600">In: <span className="font-semibold">{req.requestedIn}</span></div>
                          <div className="text-teal-600">Out: <span className="font-semibold">{req.requestedOut}</span></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 max-w-[180px]">
                        <p className="text-xs text-slate-500 truncate" title={req.reason}>{req.reason}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{req.appliedOn}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${cfg.bg} ${cfg.color}`}>
                          {cfg.icon} {req.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {req.status === 'Pending' && (
                          <div className="flex items-center gap-1.5">
                            <Button size="sm" onClick={() => updateStatus(req.id, 'Approved')}
                              className="h-7 px-2.5 text-xs bg-teal-500 hover:bg-teal-600 text-white rounded-lg">✓ Approve</Button>
                            <Button size="sm" variant="outline" onClick={() => updateStatus(req.id, 'Rejected')}
                              className="h-7 px-2.5 text-xs border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg">✕ Reject</Button>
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

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
          <span className="text-sm text-slate-500">
            {filtered.length === 0 ? 'No results' : `Showing ${(currentPage-1)*ITEMS_PER_PAGE+1}–${Math.min(currentPage*ITEMS_PER_PAGE, filtered.length)} of ${filtered.length}`}
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="w-8 h-8 p-0 rounded-lg"><ChevronLeft className="w-4 h-4" /></Button>
              {Array.from({ length: totalPages }, (_, i) => i+1).map(p => (
                <Button key={p} size="sm" variant={currentPage === p ? 'default' : 'outline'}
                  className={`w-8 h-8 p-0 rounded-lg ${currentPage === p ? 'bg-teal-500 border-teal-500 hover:bg-teal-600' : ''}`}
                  onClick={() => setCurrentPage(p)}>{p}</Button>
              ))}
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="w-8 h-8 p-0 rounded-lg"><ChevronRight className="w-4 h-4" /></Button>
            </div>
          )}
        </div>
      </div>

      {/* New Request Modal */}
      <AnimatePresence>
        {showNewModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowNewModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-bold text-slate-800 text-lg">New Regularization Request</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Submit a missed punch correction</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowNewModal(false)} className="w-8 h-8 p-0 rounded-lg"><X className="w-4 h-4" /></Button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">Employee Name</Label>
                  <Input value={newReq.employee} onChange={e => setNewReq(p => ({ ...p, employee: e.target.value }))} placeholder="Enter employee name" className="rounded-xl border-slate-200" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">Date</Label>
                  <Input type="date" value={newReq.date} onChange={e => setNewReq(p => ({ ...p, date: e.target.value }))} className="rounded-xl border-slate-200" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">Requested Check In</Label>
                    <Input type="time" value={newReq.requestedIn} onChange={e => setNewReq(p => ({ ...p, requestedIn: e.target.value }))} className="rounded-xl border-slate-200" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">Requested Check Out</Label>
                    <Input type="time" value={newReq.requestedOut} onChange={e => setNewReq(p => ({ ...p, requestedOut: e.target.value }))} className="rounded-xl border-slate-200" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">Reason</Label>
                  <textarea value={newReq.reason} onChange={e => setNewReq(p => ({ ...p, reason: e.target.value }))} placeholder="Explain why regularization is needed..." rows={3}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20 resize-none" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowNewModal(false)} className="flex-1 rounded-xl border-slate-200">Cancel</Button>
                <Button onClick={submitNew} disabled={!newReq.employee || !newReq.date}
                  className="flex-1 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700">
                  Submit Request
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
