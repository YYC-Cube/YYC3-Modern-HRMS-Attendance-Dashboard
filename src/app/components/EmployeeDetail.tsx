import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, Briefcase, Shield,
  CreditCard, Heart, Building2, User, Clock, CheckCircle2,
  AlertTriangle, FileText, TrendingUp, Edit2, Download, Star,
  Activity
} from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { type Employee } from '../data/employeeData';
import { useAppData } from '../context/AppDataContext';
import { EditEmployeeModal } from './EditEmployeeModal';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const deptColors: Record<string, string> = {
  'FINANCE & ACCOUNTS': 'from-violet-500 to-purple-600',
  'HUMAN RESOURCES': 'from-teal-500 to-cyan-600',
  'IT DEPARTMENT': 'from-indigo-500 to-blue-600',
  'MANAGEMENT': 'from-emerald-500 to-green-600',
  'SALES': 'from-amber-500 to-orange-500',
  'MARKETING': 'from-rose-500 to-pink-600',
  'OPERATIONS': 'from-slate-500 to-gray-600',
};

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
const fmtCurrency = (n: number) => `₹${(n / 1000).toFixed(0)}K`;
const fmtFull = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const attendanceChartData = [
  { month: 'Jan', present: 21, absent: 2 },
  { month: 'Feb', present: 20, absent: 1 },
  { month: 'Mar', present: 22, absent: 1 },
  { month: 'Apr', present: 19, absent: 3 },
  { month: 'May', present: 23, absent: 0 },
  { month: 'Jun', present: 22, absent: 1 },
];

type ProfileTab = 'profile' | 'attendance' | 'leave' | 'salary' | 'documents';

const tabs: { key: ProfileTab; label: string; icon: React.ReactNode }[] = [
  { key: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  { key: 'attendance', label: 'Attendance', icon: <Activity className="w-4 h-4" /> },
  { key: 'leave', label: 'Leave', icon: <Calendar className="w-4 h-4" /> },
  { key: 'salary', label: 'Salary', icon: <TrendingUp className="w-4 h-4" /> },
  { key: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
];

interface EmployeeDetailProps {
  employee: Employee;
  onBack: () => void;
  onViewPayslip: (emp: Employee) => void;
}

export function EmployeeDetail({ employee: initialEmp, onBack, onViewPayslip }: EmployeeDetailProps) {
  const { updateEmployee, employees } = useAppData();
  const emp = employees.find(e => e.id === initialEmp.id) ?? initialEmp;
  const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
  const [editOpen, setEditOpen] = useState(false);

  const gross = emp.salary.basic + emp.salary.hra + emp.salary.specialAllowance +
    emp.salary.transportAllowance + emp.salary.medicalAllowance;
  const deductions = emp.salary.pf + emp.salary.esi + emp.salary.tds +
    emp.salary.professionalTax + emp.salary.otherDeductions;
  const netMonthly = Math.round((gross - deductions) / 12);
  const attendanceRate = Math.round((emp.attendanceSummary.present / emp.attendanceSummary.workingDays) * 100);

  const leaveHistory = [
    { type: 'Casual Leave', from: '20 May 2026', to: '21 May 2026', days: 2, status: 'Approved' },
    { type: 'Sick Leave', from: '03 Apr 2026', to: '03 Apr 2026', days: 1, status: 'Approved' },
    { type: 'Earned Leave', from: '15 Mar 2026', to: '17 Mar 2026', days: 3, status: 'Approved' },
  ];

  const documents = [
    { name: 'Offer Letter', date: emp.joinDate, size: '245 KB', type: 'PDF' },
    { name: 'Appointment Letter', date: emp.joinDate, size: '312 KB', type: 'PDF' },
    { name: 'Aadhar Card', date: '01 Jan 2024', size: '890 KB', type: 'Image' },
    { name: 'PAN Card', date: '01 Jan 2024', size: '450 KB', type: 'Image' },
    { name: 'Educational Certificates', date: '15 Feb 2024', size: '1.2 MB', type: 'PDF' },
    { name: 'Bank Details Form', date: emp.joinDate, size: '180 KB', type: 'PDF' },
  ];

  return (
    <>
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="p-6 space-y-5">
      {/* Back */}
      <Button variant="ghost" onClick={onBack} className="gap-2 text-slate-600 hover:text-slate-800 rounded-xl">
        <ArrowLeft className="w-4 h-4" /> Back to Employees
      </Button>

      {/* Hero Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className={`h-28 bg-gradient-to-r ${deptColors[emp.department] || 'from-teal-500 to-cyan-600'} relative`}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 0%, transparent 60%)' }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <Avatar className="w-20 h-20 ring-4 ring-white shadow-xl">
              <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department] || 'from-teal-500 to-cyan-600'} text-white text-2xl font-bold`}>
                {getInitials(emp.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-2 mt-12">
              <Button variant="outline" onClick={() => setEditOpen(true)} className="gap-2 rounded-xl border-slate-200 text-sm hover:border-violet-400 hover:text-violet-600 transition-colors">
                <Edit2 className="w-3.5 h-3.5" /> Edit Profile
              </Button>
              <Button onClick={() => onViewPayslip(emp)} className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl gap-2 text-sm">
                <Download className="w-3.5 h-3.5" /> View Payslip
              </Button>
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{emp.name}</h1>
              <p className="text-slate-500 mt-0.5">{emp.designation} · {emp.department}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">{emp.code}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                  emp.status === 'Active' ? 'bg-teal-50 text-teal-700 border border-teal-200' :
                  emp.status === 'On Leave' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                  'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>{emp.status}</span>
                <span className="text-xs bg-violet-50 text-violet-700 border border-violet-200 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1">
                  <Shield className="w-3 h-3" /> {emp.role}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-teal-50 rounded-xl p-3 border border-teal-200">
                <div className="text-xl font-bold text-teal-700">{attendanceRate}%</div>
                <div className="text-xs text-teal-600 mt-0.5">Attendance</div>
              </div>
              <div className="bg-violet-50 rounded-xl p-3 border border-violet-200">
                <div className="text-xl font-bold text-violet-700">{emp.leaveBalance.casual + emp.leaveBalance.sick + emp.leaveBalance.earned}</div>
                <div className="text-xs text-violet-600 mt-0.5">Leave Bal.</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 border border-amber-200">
                <div className="text-xl font-bold text-amber-700">{fmtCurrency(netMonthly)}</div>
                <div className="text-xs text-amber-600 mt-0.5">Net/Month</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)}
              className={`relative flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === t.key ? 'text-teal-600' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {t.icon} {t.label}
              {activeTab === t.key && <motion.div layoutId="empDetailTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500" />}
            </button>
          ))}
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Personal Info */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2"><User className="w-4 h-4 text-teal-500" /> Personal Information</h3>
                    <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                      {[
                        { label: 'Full Name', value: emp.name },
                        { label: 'Date of Birth', value: emp.dob },
                        { label: 'Gender', value: emp.gender },
                        { label: 'Blood Group', value: emp.bloodGroup },
                        { label: 'Phone', value: emp.phone },
                        { label: 'Email', value: emp.email },
                        { label: 'Address', value: `${emp.address}, ${emp.city}, ${emp.state}` },
                        { label: 'Emergency Contact', value: `${emp.emergencyContact} · ${emp.emergencyPhone}` },
                      ].map(field => (
                        <div key={field.label} className="flex items-start gap-3">
                          <span className="text-xs font-medium text-slate-400 w-36 shrink-0 pt-0.5">{field.label}</span>
                          <span className="text-sm text-slate-700 font-medium flex-1">{field.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Job Info */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2"><Briefcase className="w-4 h-4 text-violet-500" /> Job Information</h3>
                    <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                      {[
                        { label: 'Employee Code', value: emp.code },
                        { label: 'Designation', value: emp.designation },
                        { label: 'Department', value: emp.department },
                        { label: 'Role', value: emp.role },
                        { label: 'Employee Type', value: emp.empType },
                        { label: 'Shift', value: emp.shift },
                        { label: 'Site', value: emp.site },
                        { label: 'Reporting To', value: emp.reportingTo },
                        { label: 'Join Date', value: emp.joinDate },
                      ].map(field => (
                        <div key={field.label} className="flex items-start gap-3">
                          <span className="text-xs font-medium text-slate-400 w-36 shrink-0 pt-0.5">{field.label}</span>
                          <span className="text-sm text-slate-700 font-medium flex-1">{field.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" /> Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {emp.skills.map(skill => (
                          <span key={skill} className="text-xs bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700 border border-teal-200 px-3 py-1 rounded-full font-medium">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Banking & Compliance */}
                <div>
                  <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-3"><CreditCard className="w-4 h-4 text-indigo-500" /> Banking & Compliance</h3>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { label: 'PAN Number', value: emp.panNo },
                      { label: 'Aadhar', value: emp.aadharNo },
                      { label: 'Bank Name', value: emp.bankName },
                      { label: 'Account No.', value: emp.accountNo },
                    ].map(f => (
                      <div key={f.label} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                        <p className="text-xs text-slate-400 mb-1">{f.label}</p>
                        <p className="text-sm font-semibold text-slate-800">{f.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ATTENDANCE TAB */}
            {activeTab === 'attendance' && (
              <motion.div key="attendance" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-5">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Present', value: emp.attendanceSummary.present, color: 'text-teal-700', bg: 'bg-teal-50', border: 'border-teal-200' },
                    { label: 'Absent', value: emp.attendanceSummary.absent, color: 'text-rose-700', bg: 'bg-rose-50', border: 'border-rose-200' },
                    { label: 'Late', value: emp.attendanceSummary.late, color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
                    { label: 'Attendance Rate', value: `${attendanceRate}%`, color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-200' },
                  ].map(s => (
                    <div key={s.label} className={`${s.bg} rounded-xl p-4 border ${s.border}`}>
                      <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                      <div className="text-sm text-slate-500 mt-0.5">{s.label}</div>
                      <div className="text-xs text-slate-400 mt-1">June 2026</div>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-4">6-Month Attendance Trend</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={attendanceChartData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                      <Bar dataKey="present" name="Present" fill="#14b8a6" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="absent" name="Absent" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {/* LEAVE TAB */}
            {activeTab === 'leave' && (
              <motion.div key="leave" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-5">
                <h3 className="font-semibold text-slate-800">Leave Balance</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Casual Leave', total: 12, avail: emp.leaveBalance.casual, color: '#14b8a6' },
                    { label: 'Sick Leave', total: 10, avail: emp.leaveBalance.sick, color: '#8b5cf6' },
                    { label: 'Earned Leave', total: 21, avail: emp.leaveBalance.earned, color: '#f59e0b' },
                  ].map(lb => (
                    <div key={lb.label} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">{lb.label}</span>
                        <span className="text-xs text-slate-400">of {lb.total}</span>
                      </div>
                      <div className="text-3xl font-bold mb-2" style={{ color: lb.color }}>{lb.avail}</div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(lb.avail / lb.total) * 100}%` }}
                          transition={{ duration: 0.8 }}
                          className="h-full rounded-full"
                          style={{ background: lb.color }}
                        />
                      </div>
                      <div className="text-xs text-slate-400 mt-1">{lb.total - lb.avail} days used</div>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Leave History (2026)</h3>
                  <div className="space-y-2">
                    {leaveHistory.map((lh, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center"><Calendar className="w-4 h-4 text-teal-600" /></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-800">{lh.type}</p>
                          <p className="text-xs text-slate-400">{lh.from} – {lh.to} · {lh.days} {lh.days === 1 ? 'day' : 'days'}</p>
                        </div>
                        <span className="text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> {lh.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SALARY TAB */}
            {activeTab === 'salary' && (
              <motion.div key="salary" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-5">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200 col-span-1">
                    <p className="text-xs text-teal-600 font-medium">Annual CTC</p>
                    <p className="text-2xl font-bold text-teal-700 mt-1">{fmtFull(emp.salary.ctc)}</p>
                  </div>
                  <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 border border-violet-200">
                    <p className="text-xs text-violet-600 font-medium">Monthly Gross</p>
                    <p className="text-2xl font-bold text-violet-700 mt-1">{fmtFull(Math.round(gross / 12))}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-200">
                    <p className="text-xs text-emerald-600 font-medium">Monthly Net (Take-home)</p>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">{fmtFull(netMonthly)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {/* Earnings */}
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-teal-500" /> Earnings (Monthly)
                    </h3>
                    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                      {[
                        { label: 'Basic Salary', value: emp.salary.basic / 12 },
                        { label: 'House Rent Allowance (HRA)', value: emp.salary.hra / 12 },
                        { label: 'Special Allowance', value: emp.salary.specialAllowance / 12 },
                        { label: 'Transport Allowance', value: emp.salary.transportAllowance / 12 },
                        { label: 'Medical Allowance', value: emp.salary.medicalAllowance / 12 },
                      ].map((item, i) => (
                        <div key={item.label} className={`flex justify-between px-4 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                          <span className="text-slate-600">{item.label}</span>
                          <span className="font-semibold text-teal-700">{fmtFull(Math.round(item.value))}</span>
                        </div>
                      ))}
                      <div className="flex justify-between px-4 py-3 bg-teal-50 border-t border-teal-200">
                        <span className="font-semibold text-teal-800">Gross Earnings</span>
                        <span className="font-bold text-teal-800">{fmtFull(Math.round(gross / 12))}</span>
                      </div>
                    </div>
                  </div>

                  {/* Deductions */}
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500" /> Deductions (Monthly)
                    </h3>
                    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                      {[
                        { label: 'Provident Fund (PF)', value: emp.salary.pf / 12 },
                        { label: 'ESI', value: emp.salary.esi / 12 },
                        { label: 'TDS / Income Tax', value: emp.salary.tds / 12 },
                        { label: 'Professional Tax', value: emp.salary.professionalTax / 12 },
                        { label: 'Other Deductions', value: emp.salary.otherDeductions / 12 },
                      ].map((item, i) => (
                        <div key={item.label} className={`flex justify-between px-4 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                          <span className="text-slate-600">{item.label}</span>
                          <span className={`font-semibold ${item.value > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                            {item.value > 0 ? fmtFull(Math.round(item.value)) : '—'}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between px-4 py-3 bg-rose-50 border-t border-rose-200">
                        <span className="font-semibold text-rose-800">Total Deductions</span>
                        <span className="font-bold text-rose-800">{fmtFull(Math.round(deductions / 12))}</span>
                      </div>
                    </div>

                    <div className="mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 text-white flex items-center justify-between">
                      <span className="font-semibold">Net Take-Home Salary</span>
                      <span className="text-2xl font-bold">{fmtFull(netMonthly)}</span>
                    </div>
                  </div>
                </div>

                <Button onClick={() => onViewPayslip(emp)} className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl gap-2">
                  <Download className="w-4 h-4" /> View & Download Latest Payslip
                </Button>
              </motion.div>
            )}

            {/* DOCUMENTS TAB */}
            {activeTab === 'documents' && (
              <motion.div key="documents" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3">
                {documents.map((doc, i) => (
                  <motion.div key={doc.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-white hover:border-teal-200 transition-all group cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${doc.type === 'PDF' ? 'bg-rose-100' : 'bg-blue-100'}`}>
                      <FileText className={`w-5 h-5 ${doc.type === 'PDF' ? 'text-rose-600' : 'text-blue-600'}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">{doc.name}</p>
                      <p className="text-xs text-slate-400">{doc.type} · {doc.size} · Uploaded {doc.date}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1.5 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity text-teal-600">
                      <Download className="w-3.5 h-3.5" /> Download
                    </Button>
                  </motion.div>
                ))}
                <Button variant="outline" className="w-full rounded-xl border-dashed border-slate-300 text-slate-500 hover:border-teal-400 hover:text-teal-600 transition-all gap-2">
                  <FileText className="w-4 h-4" /> Upload New Document
                </Button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </motion.div>

      <EditEmployeeModal
        employee={editOpen ? emp : null}
        onClose={() => setEditOpen(false)}
        onSave={updated => { updateEmployee(updated); setEditOpen(false); }}
      />
    </>
  );
}
