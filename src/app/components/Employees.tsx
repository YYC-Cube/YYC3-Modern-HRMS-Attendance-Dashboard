import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, Plus, Search, Shield, ChevronRight, Mail, Edit2,
  Building2, Calendar, CheckCircle2, Clock,
  XCircle, AlertCircle, Download, Grid3X3, List
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { type Employee, type EmpRole } from '../data/employeeData';
import { useAppData } from '../context/AppDataContext';
import { exportCSV } from '../utils/export';
import { AddEmployeeModal } from './AddEmployeeModal';
import { EditRoleModal } from './EditRoleModal';

const deptColors: Record<string, string> = {
  'FINANCE & ACCOUNTS': 'from-violet-500 to-purple-600',
  'HUMAN RESOURCES': 'from-teal-500 to-cyan-600',
  'IT DEPARTMENT': 'from-indigo-500 to-blue-600',
  'MANAGEMENT': 'from-emerald-500 to-green-600',
  'SALES': 'from-amber-500 to-orange-500',
  'MARKETING': 'from-rose-500 to-pink-600',
  'OPERATIONS': 'from-slate-500 to-gray-600',
};

const statusCfg: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  Active: { color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <CheckCircle2 className="w-3 h-3" /> },
  'On Leave': { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <Clock className="w-3 h-3" /> },
  Inactive: { color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200', icon: <XCircle className="w-3 h-3" /> },
  Probation: { color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: <AlertCircle className="w-3 h-3" /> },
};

const roleCfg: Record<EmpRole, string> = {
  Admin: 'text-rose-600 bg-rose-50', Director: 'text-violet-600 bg-violet-50',
  'HR Manager': 'text-teal-600 bg-teal-50', Manager: 'text-indigo-600 bg-indigo-50',
  'Team Lead': 'text-amber-600 bg-amber-50', Employee: 'text-emerald-600 bg-emerald-50', Intern: 'text-slate-600 bg-slate-100',
};

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
type Tab = 'directory' | 'roles';

interface Props { onViewEmployee: (emp: Employee) => void; }

export function Employees({ onViewEmployee }: Props) {
  const { employees, roles, addEmployee, updateRole } = useAppData();
  const [tab, setTab] = useState<Tab>('directory');
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [addOpen, setAddOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<typeof roles[0] | null>(null);

  const departments = Array.from(new Set(employees.map(e => e.department)));

  const filtered = employees.filter(e =>
    (deptFilter === 'all' || e.department === deptFilter) &&
    (statusFilter === 'all' || e.status === statusFilter) &&
    (e.name.toLowerCase().includes(search.toLowerCase()) ||
     e.code.toLowerCase().includes(search.toLowerCase()) ||
     e.designation.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Employees</h1>
          <p className="text-slate-500 text-sm mt-0.5">{employees.length} team members across {departments.length} departments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => exportCSV(employees.map(e => ({
            Code: e.code, Name: e.name, Designation: e.designation, Department: e.department,
            Role: e.role, Status: e.status, 'Join Date': e.joinDate, Email: e.email,
          })), 'employees')} className="gap-2 rounded-xl border-slate-200">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button onClick={() => setAddOpen(true)}
            className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700 shadow-md gap-2 rounded-xl">
            <Plus className="w-4 h-4" /> Add Employee
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total', value: employees.length, icon: Users, color: 'from-indigo-50 to-blue-50', text: 'text-indigo-700', iconBg: 'from-indigo-500 to-blue-600' },
          { label: 'Active', value: employees.filter(e => e.status === 'Active').length, icon: CheckCircle2, color: 'from-teal-50 to-cyan-50', text: 'text-teal-700', iconBg: 'from-teal-500 to-cyan-600' },
          { label: 'On Leave', value: employees.filter(e => e.status === 'On Leave').length, icon: Clock, color: 'from-amber-50 to-orange-50', text: 'text-amber-700', iconBg: 'from-amber-500 to-orange-500' },
          { label: 'Departments', value: departments.length, icon: Building2, color: 'from-violet-50 to-purple-50', text: 'text-violet-700', iconBg: 'from-violet-500 to-purple-600' },
        ].map(s => (
          <motion.div key={s.label} whileHover={{ y: -2 }} className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 border border-white/80 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div><div className={`text-3xl font-bold ${s.text}`}>{s.value}</div><div className="text-sm text-slate-500 mt-0.5">{s.label}</div></div>
              <div className={`w-10 h-10 bg-gradient-to-br ${s.iconBg} rounded-xl flex items-center justify-center text-white shadow-md`}><s.icon className="w-5 h-5" /></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 w-fit shadow-sm">
        {(['directory', 'roles'] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t ? 'bg-teal-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}>
            {t === 'directory' ? <Users className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
            {t === 'directory' ? 'Employee Directory' : 'Roles & Permissions'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'directory' && (
          <motion.div key="dir" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
            {/* Filters */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, code, title..."
                  className="pl-9 rounded-xl border-slate-200 w-60" />
              </div>
              <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
                className="text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-teal-400">
                <option value="all">All Departments</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className="text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-teal-400">
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
                <option value="Probation">Probation</option>
              </select>
              <span className="text-sm text-slate-500">{filtered.length} employees</span>
              <div className="ml-auto flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode==='grid'?'bg-white shadow-sm text-teal-600':'text-slate-400'}`}><Grid3X3 className="w-4 h-4" /></button>
                <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode==='list'?'bg-white shadow-sm text-teal-600':'text-slate-400'}`}><List className="w-4 h-4" /></button>
              </div>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((emp, i) => {
                  const sc = statusCfg[emp.status] ?? statusCfg['Active'];
                  return (
                    <motion.div key={emp.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                      whileHover={{ y: -4, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.12)' }}
                      onClick={() => onViewEmployee(emp)}
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 cursor-pointer group transition-shadow">
                      <div className={`h-1.5 rounded-full bg-gradient-to-r ${deptColors[emp.department]||'from-slate-400 to-gray-500'} mb-4`} />
                      <div className="flex items-start justify-between mb-3">
                        <Avatar className="w-12 h-12 ring-2 ring-white shadow-md">
                          <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department]||'from-slate-400 to-gray-500'} text-white font-semibold`}>
                            {getInitials(emp.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg border ${sc.bg} ${sc.color}`}>{sc.icon} {emp.status}</span>
                      </div>
                      <h3 className="font-semibold text-slate-800 group-hover:text-teal-700 transition-colors">{emp.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{emp.designation}</p>
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-md mt-2 ${roleCfg[emp.role]}`}>{emp.role}</span>
                      <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-slate-500"><Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" /><span className="truncate">{emp.department}</span></div>
                        <div className="flex items-center gap-2 text-xs text-slate-500"><Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" /><span className="truncate">{emp.email}</span></div>
                        <div className="flex items-center gap-2 text-xs text-slate-500"><Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" /><span>Joined {emp.joinDate}</span></div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{emp.code}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-500 transition-colors" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-teal-50/30 border-b border-slate-100">
                      {['Employee','Designation','Department','Role','Type','Joined','Status',''].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((emp, i) => {
                      const sc = statusCfg[emp.status] ?? statusCfg['Active'];
                      return (
                        <motion.tr key={emp.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                          className="border-b border-slate-50 hover:bg-teal-50/20 transition-colors cursor-pointer group" onClick={() => onViewEmployee(emp)}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-9 h-9">
                                <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department]||'from-slate-400 to-gray-500'} text-white text-xs font-semibold`}>{getInitials(emp.name)}</AvatarFallback>
                              </Avatar>
                              <div><div className="font-semibold text-slate-800 text-sm">{emp.name}</div><div className="text-xs text-slate-400">{emp.code}</div></div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{emp.designation}</td>
                          <td className="px-4 py-3"><span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{emp.department}</span></td>
                          <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-1 rounded-lg ${roleCfg[emp.role]}`}>{emp.role}</span></td>
                          <td className="px-4 py-3 text-xs text-slate-500">{emp.empType}</td>
                          <td className="px-4 py-3 text-xs text-slate-500">{emp.joinDate}</td>
                          <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border ${sc.bg} ${sc.color}`}>{sc.icon} {emp.status}</span></td>
                          <td className="px-4 py-3"><ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-500 transition-colors" /></td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}

        {tab === 'roles' && (
          <motion.div key="roles" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {roles.map((r, i) => (
              <motion.div key={r.role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${r.color} rounded-xl flex items-center justify-center text-white shadow-md`}><Shield className="w-5 h-5" /></div>
                    <div><h3 className="font-semibold text-slate-800">{r.role}</h3><div className="text-xs text-slate-400 mt-0.5">{r.count} {r.count===1?'member':'members'}</div></div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setEditingRole(r as any)}
                    className="text-xs rounded-lg border-slate-200 h-7 gap-1.5 hover:border-teal-400 hover:text-teal-600 transition-colors">
                    <Edit2 className="w-3 h-3" /> Edit Role
                  </Button>
                </div>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{r.description}</p>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Permissions</p>
                  <div className="flex flex-wrap gap-1.5">
                    {r.permissions.map(p => (
                      <span key={p} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-teal-500" /> {p}
                      </span>
                    ))}
                  </div>
                </div>
                {r.count > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {employees.filter(e => e.role === r.role).slice(0, 4).map((e, j) => (
                        <div key={j} className={`w-7 h-7 rounded-full bg-gradient-to-br ${deptColors[e.department]||'from-slate-400 to-gray-500'} text-white text-xs font-bold flex items-center justify-center ring-2 ring-white`}>{getInitials(e.name)}</div>
                      ))}
                    </div>
                    <span className="text-xs text-slate-500">
                      {r.count > 4 ? `+${r.count-4} more` : employees.filter(e => e.role===r.role).map(e => e.name.split(' ')[0]).join(', ')}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AddEmployeeModal isOpen={addOpen} onClose={() => setAddOpen(false)} onAdd={addEmployee} existingCount={employees.length} />
      <EditRoleModal role={editingRole} onClose={() => setEditingRole(null)} onSave={(role, updates) => { updateRole(role, updates); setEditingRole(null); }} />
    </motion.div>
  );
}
