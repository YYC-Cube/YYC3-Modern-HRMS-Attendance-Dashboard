import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Settings as SettingsIcon, Building2, Clock, Calendar, Bell,
  Shield, Users, Save, CheckCircle2, ChevronRight, Plus, X, Trash2
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type Tab = 'company' | 'attendance' | 'leave' | 'notifications' | 'roles';

const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: 'company', label: 'Company Info', icon: <Building2 className="w-4 h-4" /> },
  { key: 'attendance', label: 'Attendance Setup', icon: <Clock className="w-4 h-4" /> },
  { key: 'leave', label: 'Leave Policy', icon: <Calendar className="w-4 h-4" /> },
  { key: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  { key: 'roles', label: 'Roles & Access', icon: <Shield className="w-4 h-4" /> },
];

interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  gracePeriod: string;
}

interface LeaveType {
  id: string;
  name: string;
  days: number;
  carryForward: boolean;
  encashable: boolean;
}

export function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>('company');
  const [saved, setSaved] = useState(false);

  const [company, setCompany] = useState({
    name: 'HRMS Corp Pvt. Ltd.',
    gstin: '27AAAAA0000A1Z5',
    pan: 'AAAAA0000A',
    address: '123 Business Park, Sector 5',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 1234 5678',
    email: 'hr@hrmscorp.com',
    website: 'www.hrmscorp.com',
    financialYear: 'April-March',
    currency: 'INR',
  });

  const [shifts, setShifts] = useState<Shift[]>([
    { id: 's1', name: 'General', startTime: '09:00', endTime: '18:00', gracePeriod: '15' },
    { id: 's2', name: 'Morning', startTime: '07:00', endTime: '15:00', gracePeriod: '10' },
    { id: 's3', name: 'Evening', startTime: '14:00', endTime: '22:00', gracePeriod: '15' },
    { id: 's4', name: 'Night', startTime: '22:00', endTime: '06:00', gracePeriod: '20' },
    { id: 's5', name: 'Flexible', startTime: '08:00', endTime: '20:00', gracePeriod: '30' },
  ]);

  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([
    { id: 'l1', name: 'Casual Leave', days: 12, carryForward: false, encashable: false },
    { id: 'l2', name: 'Sick Leave', days: 10, carryForward: false, encashable: false },
    { id: 'l3', name: 'Earned Leave', days: 21, carryForward: true, encashable: true },
    { id: 'l4', name: 'Maternity Leave', days: 180, carryForward: false, encashable: false },
    { id: 'l5', name: 'Paternity Leave', days: 7, carryForward: false, encashable: false },
  ]);

  const [notifSettings, setNotifSettings] = useState({
    leaveRequest: true, leaveApproval: true, attendanceAlert: true,
    payrollProcessed: true, projectDeadline: false, invoiceDue: true,
    regularization: true, emailDigest: false, smsAlert: false,
  });

  const [attendanceSettings, setAttendanceSettings] = useState({
    weekOff: 'sunday',
    halfDayThreshold: '4',
    overtimeAfter: '9',
    biometric: 'enabled',
    geoFencing: 'disabled',
    selfService: 'enabled',
    autoMarkAbsent: 'enabled',
    lateMarkThreshold: '30',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const deleteShift = (id: string) => setShifts(prev => prev.filter(s => s.id !== id));
  const addShift = () => setShifts(prev => [...prev, { id: `s${Date.now()}`, name: 'New Shift', startTime: '09:00', endTime: '18:00', gracePeriod: '15' }]);

  const roles = [
    { name: 'Super Admin', users: 1, permissions: 'Full Access', color: 'bg-rose-100 text-rose-700' },
    { name: 'HR Manager', users: 3, permissions: 'HR + Leave + Attendance', color: 'bg-violet-100 text-violet-700' },
    { name: 'Manager', users: 8, permissions: 'Team View + Approvals', color: 'bg-blue-100 text-blue-700' },
    { name: 'Employee', users: 152, permissions: 'Self Service Only', color: 'bg-teal-100 text-teal-700' },
    { name: 'Accountant', users: 4, permissions: 'Payroll + Invoicing', color: 'bg-amber-100 text-amber-700' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
          <p className="text-slate-500 text-sm mt-0.5">Configure system preferences and policies</p>
        </div>
        <Button onClick={handleSave}
          className={`gap-2 rounded-xl shadow-md transition-all ${saved ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700'} text-white`}>
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </Button>
      </div>

      <div className="flex gap-5">
        {/* Left Tabs */}
        <div className="w-52 shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm p-2 h-fit">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 ${
                activeTab === tab.key ? 'bg-teal-500/10 text-teal-700 border border-teal-500/20' : 'text-slate-600 hover:bg-slate-50'
              }`}>
              <span className={activeTab === tab.key ? 'text-teal-600' : 'text-slate-400'}>{tab.icon}</span>
              {tab.label}
              {activeTab === tab.key && <ChevronRight className="w-3.5 h-3.5 ml-auto text-teal-500" />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {activeTab === 'company' && (
              <motion.div key="company" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2"><Building2 className="w-5 h-5 text-teal-600" /> Company Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Company Name', key: 'name' },
                    { label: 'GSTIN', key: 'gstin' },
                    { label: 'PAN Number', key: 'pan' },
                    { label: 'Phone', key: 'phone' },
                    { label: 'Email', key: 'email' },
                    { label: 'Website', key: 'website' },
                  ].map(f => (
                    <div key={f.key} className="space-y-1.5">
                      <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                      <Input value={company[f.key as keyof typeof company]} onChange={e => setCompany(p => ({ ...p, [f.key]: e.target.value }))} className="rounded-xl border-slate-200 focus:border-teal-400 focus:ring-teal-400/20" />
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">Address</Label>
                  <Input value={company.address} onChange={e => setCompany(p => ({ ...p, address: e.target.value }))} className="rounded-xl border-slate-200 focus:border-teal-400 focus:ring-teal-400/20" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[{ label: 'City', key: 'city' }, { label: 'State', key: 'state' }, { label: 'Pincode', key: 'pincode' }].map(f => (
                    <div key={f.key} className="space-y-1.5">
                      <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                      <Input value={company[f.key as keyof typeof company]} onChange={e => setCompany(p => ({ ...p, [f.key]: e.target.value }))} className="rounded-xl border-slate-200 focus:border-teal-400 focus:ring-teal-400/20" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">Financial Year</Label>
                    <Select value={company.financialYear} onValueChange={v => setCompany(p => ({ ...p, financialYear: v }))}>
                      <SelectTrigger className="rounded-xl border-slate-200"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="April-March">April – March</SelectItem>
                        <SelectItem value="January-December">January – December</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">Currency</Label>
                    <Select value={company.currency} onValueChange={v => setCompany(p => ({ ...p, currency: v }))}>
                      <SelectTrigger className="rounded-xl border-slate-200"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'attendance' && (
              <motion.div key="attendance" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-5"><Clock className="w-5 h-5 text-teal-600" /> General Attendance Settings</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Weekly Off', key: 'weekOff', options: [['sunday','Sunday'],['saturday','Saturday'],['saturday-sunday','Saturday & Sunday']] },
                      { label: 'Biometric', key: 'biometric', options: [['enabled','Enabled'],['disabled','Disabled']] },
                      { label: 'Geo Fencing', key: 'geoFencing', options: [['enabled','Enabled'],['disabled','Disabled']] },
                      { label: 'Self Service Punch', key: 'selfService', options: [['enabled','Enabled'],['disabled','Disabled']] },
                      { label: 'Auto Mark Absent', key: 'autoMarkAbsent', options: [['enabled','Enabled'],['disabled','Disabled']] },
                    ].map(f => (
                      <div key={f.key} className="space-y-1.5">
                        <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                        <Select value={attendanceSettings[f.key as keyof typeof attendanceSettings]} onValueChange={v => setAttendanceSettings(p => ({ ...p, [f.key]: v }))}>
                          <SelectTrigger className="rounded-xl border-slate-200"><SelectValue /></SelectTrigger>
                          <SelectContent>{f.options.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                    ))}
                    {[
                      { label: 'Half Day Threshold (hrs)', key: 'halfDayThreshold' },
                      { label: 'Overtime After (hrs)', key: 'overtimeAfter' },
                      { label: 'Late Mark Grace Period (min)', key: 'lateMarkThreshold' },
                    ].map(f => (
                      <div key={f.key} className="space-y-1.5">
                        <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                        <Input type="number" value={attendanceSettings[f.key as keyof typeof attendanceSettings]} onChange={e => setAttendanceSettings(p => ({ ...p, [f.key]: e.target.value }))} className="rounded-xl border-slate-200" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-semibold text-slate-800 flex items-center gap-2"><Clock className="w-5 h-5 text-teal-600" /> Shift Management</h2>
                    <Button onClick={addShift} size="sm" className="gap-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white"><Plus className="w-3.5 h-3.5" /> Add Shift</Button>
                  </div>
                  <div className="space-y-3">
                    {shifts.map(shift => (
                      <div key={shift.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <Input value={shift.name} onChange={e => setShifts(p => p.map(s => s.id === shift.id ? { ...s, name: e.target.value } : s))} className="rounded-lg border-slate-200 w-32 text-sm" />
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <span>From</span>
                          <Input type="time" value={shift.startTime} onChange={e => setShifts(p => p.map(s => s.id === shift.id ? { ...s, startTime: e.target.value } : s))} className="rounded-lg border-slate-200 w-28 text-sm" />
                          <span>To</span>
                          <Input type="time" value={shift.endTime} onChange={e => setShifts(p => p.map(s => s.id === shift.id ? { ...s, endTime: e.target.value } : s))} className="rounded-lg border-slate-200 w-28 text-sm" />
                          <span>Grace</span>
                          <Input type="number" value={shift.gracePeriod} onChange={e => setShifts(p => p.map(s => s.id === shift.id ? { ...s, gracePeriod: e.target.value } : s))} className="rounded-lg border-slate-200 w-16 text-sm" />
                          <span className="text-xs text-slate-400">min</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => deleteShift(shift.id)} className="w-8 h-8 p-0 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 ml-auto">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'leave' && (
              <motion.div key="leave" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-slate-800 flex items-center gap-2"><Calendar className="w-5 h-5 text-teal-600" /> Leave Policy Configuration</h2>
                  <Button size="sm" onClick={() => setLeaveTypes(p => [...p, { id: `l${Date.now()}`, name: 'New Leave Type', days: 0, carryForward: false, encashable: false }])}
                    className="gap-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white"><Plus className="w-3.5 h-3.5" /> Add Type</Button>
                </div>
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {['Leave Type', 'Annual Days', 'Carry Forward', 'Encashable', ''].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {leaveTypes.map(lt => (
                        <tr key={lt.id} className="border-b border-slate-100">
                          <td className="px-4 py-3">
                            <Input value={lt.name} onChange={e => setLeaveTypes(p => p.map(l => l.id === lt.id ? { ...l, name: e.target.value } : l))} className="rounded-lg border-slate-200 w-44 text-sm" />
                          </td>
                          <td className="px-4 py-3">
                            <Input type="number" value={lt.days} onChange={e => setLeaveTypes(p => p.map(l => l.id === lt.id ? { ...l, days: +e.target.value } : l))} className="rounded-lg border-slate-200 w-20 text-sm" />
                          </td>
                          <td className="px-4 py-3">
                            <button onClick={() => setLeaveTypes(p => p.map(l => l.id === lt.id ? { ...l, carryForward: !l.carryForward } : l))}
                              className={`w-10 h-5.5 rounded-full transition-colors relative ${lt.carryForward ? 'bg-teal-500' : 'bg-slate-200'}`} style={{ height: 22, width: 40 }}>
                              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${lt.carryForward ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <button onClick={() => setLeaveTypes(p => p.map(l => l.id === lt.id ? { ...l, encashable: !l.encashable } : l))}
                              className={`w-10 h-5.5 rounded-full transition-colors relative ${lt.encashable ? 'bg-teal-500' : 'bg-slate-200'}`} style={{ height: 22, width: 40 }}>
                              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${lt.encashable ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="sm" onClick={() => setLeaveTypes(p => p.filter(l => l.id !== lt.id))} className="w-8 h-8 p-0 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div key="notifications" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-5"><Bell className="w-5 h-5 text-teal-600" /> Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { key: 'leaveRequest', label: 'Leave Request Submitted', desc: 'Notify manager when employee applies for leave' },
                    { key: 'leaveApproval', label: 'Leave Approval / Rejection', desc: 'Notify employee when leave is approved or rejected' },
                    { key: 'attendanceAlert', label: 'Attendance Alerts', desc: 'Alert when employee is marked absent or late' },
                    { key: 'payrollProcessed', label: 'Payroll Processed', desc: 'Notify employees when payslip is generated' },
                    { key: 'projectDeadline', label: 'Project Deadline Reminder', desc: 'Remind team 2 days before project milestones' },
                    { key: 'invoiceDue', label: 'Invoice Due Reminder', desc: 'Alert when invoice is approaching due date' },
                    { key: 'regularization', label: 'Regularization Requests', desc: 'Notify HR when regularization is submitted' },
                    { key: 'emailDigest', label: 'Daily Email Digest', desc: 'Send daily attendance summary to managers' },
                    { key: 'smsAlert', label: 'SMS Alerts', desc: 'Send SMS for critical alerts (requires SMS gateway)' },
                  ].map(n => (
                    <div key={n.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{n.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                      </div>
                      <button onClick={() => setNotifSettings(p => ({ ...p, [n.key]: !p[n.key as keyof typeof p] }))}
                        className={`rounded-full transition-colors relative shrink-0 ${notifSettings[n.key as keyof typeof notifSettings] ? 'bg-teal-500' : 'bg-slate-200'}`}
                        style={{ height: 24, width: 44 }}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifSettings[n.key as keyof typeof notifSettings] ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'roles' && (
              <motion.div key="roles" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-slate-800 flex items-center gap-2"><Shield className="w-5 h-5 text-teal-600" /> Roles & Access Control</h2>
                  <Button size="sm" className="gap-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white"><Plus className="w-3.5 h-3.5" /> Add Role</Button>
                </div>
                <div className="space-y-3">
                  {roles.map(role => (
                    <div key={role.name} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-white hover:shadow-sm transition-all">
                      <div className={`text-xs font-bold px-3 py-1.5 rounded-lg ${role.color}`}>{role.name}</div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-600">{role.permissions}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Users className="w-4 h-4" />
                        <span>{role.users} users</span>
                      </div>
                      <Button variant="outline" size="sm" className="rounded-lg border-slate-200 text-xs">Edit Permissions</Button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
