import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, User, Briefcase, CreditCard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { type Employee, type EmpRole, type EmpStatus } from '../data/employeeData';

type Tab = 'personal' | 'job' | 'banking';
const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: 'personal', label: 'Personal', icon: <User className="w-3.5 h-3.5" /> },
  { key: 'job', label: 'Job Info', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { key: 'banking', label: 'Banking', icon: <CreditCard className="w-3.5 h-3.5" /> },
];

const DEPTS = ['FINANCE & ACCOUNTS','HUMAN RESOURCES','IT DEPARTMENT','MANAGEMENT','SALES','MARKETING','OPERATIONS'];
const ROLES: EmpRole[] = ['Admin','Director','HR Manager','Manager','Team Lead','Employee','Intern'];
const STATUSES: EmpStatus[] = ['Active','Probation','On Leave','Inactive'];

interface Props { employee: Employee | null; onClose: () => void; onSave: (emp: Employee) => void; }

export function EditEmployeeModal({ employee, onClose, onSave }: Props) {
  const [tab, setTab] = useState<Tab>('personal');
  const [form, setForm] = useState<Employee | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => { if (employee) { setForm({ ...employee }); setTab('personal'); setDone(false); } }, [employee]);

  if (!form) return null;

  const set = <K extends keyof Employee>(k: K, v: Employee[K]) => setForm(f => f ? { ...f, [k]: v } : f);

  const save = () => {
    if (!form) return;
    onSave(form);
    setDone(true);
    setTimeout(() => { setDone(false); onClose(); }, 900);
  };

  const F = (label: string, value: string, onChange: (v: string) => void, type = 'text') => (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <Input type={type} value={value} onChange={e => onChange(e.target.value)}
        className="rounded-xl border-slate-200 focus:border-violet-400 focus:ring-violet-400/20 h-9" />
    </div>
  );
  const S = (label: string, value: string, opts: string[], onChange: (v: string) => void) => (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="rounded-xl border-slate-200 h-9 text-sm"><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );

  return (
    <AnimatePresence>
      {employee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{opacity:0,scale:0.95,y:16}} animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0,scale:0.95,y:16}} transition={{type:'spring',damping:28,stiffness:340}}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">

            <div className="bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Edit Profile — {employee.name}</h2>
                <p className="text-violet-100 text-xs mt-0.5">{employee.code} · {employee.designation}</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="flex border-b border-slate-100 bg-slate-50">
              {tabs.map(t => (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${tab===t.key?'text-violet-600 border-b-2 border-violet-500 bg-white':'text-slate-500 hover:text-slate-700'}`}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 overflow-y-auto max-h-[calc(100vh-240px)]">
              {done ? (
                <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}}
                  className="flex flex-col items-center justify-center py-10">
                  <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">Profile Updated!</h3>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div key={tab} initial={{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}} transition={{duration:0.15}}>
                    {tab === 'personal' && <div className="grid grid-cols-2 gap-4">
                      {F('Full Name', form.name, v => set('name',v))}
                      {F('Email', form.email, v => set('email',v), 'email')}
                      {F('Phone', form.phone, v => set('phone',v))}
                      {F('Date of Birth', form.dob, v => set('dob',v))}
                      {S('Gender', form.gender, ['Male','Female','Other'], v => set('gender',v as any))}
                      {S('Blood Group', form.bloodGroup, ['A+','A-','B+','B-','O+','O-','AB+','AB-'], v => set('bloodGroup',v))}
                      <div className="col-span-2">{F('Address', form.address, v => set('address',v))}</div>
                      {F('City', form.city, v => set('city',v))}
                      {F('State', form.state, v => set('state',v))}
                      {F('Emergency Contact', form.emergencyContact, v => set('emergencyContact',v))}
                      {F('Emergency Phone', form.emergencyPhone, v => set('emergencyPhone',v))}
                    </div>}
                    {tab === 'job' && <div className="grid grid-cols-2 gap-4">
                      {F('Employee Code', form.code, () => {})}
                      {F('Designation', form.designation, v => set('designation',v))}
                      {S('Department', form.department, DEPTS, v => set('department',v))}
                      {S('Role', form.role, ROLES, v => set('role',v as EmpRole))}
                      {S('Status', form.status, STATUSES, v => set('status',v as EmpStatus))}
                      {S('Employee Type', form.empType, ['Full Time','Part Time','Contract','Intern'], v => set('empType',v as any))}
                      {S('Shift', form.shift, ['General','Morning','Evening','Night','Flexible'], v => set('shift',v))}
                      {S('Site', form.site, ['HEAD OFFICE','BRANCH OFFICE 1','BRANCH OFFICE 2','REMOTE'], v => set('site',v))}
                      {F('Reporting To', form.reportingTo, v => set('reportingTo',v))}
                      {F('Join Date', form.joinDate, v => set('joinDate',v))}
                      <div className="col-span-2">
                        <Label className="text-xs font-medium text-slate-600 mb-1.5 block">Skills (comma-separated)</Label>
                        <Input value={form.skills.join(', ')} onChange={e => set('skills', e.target.value.split(',').map(s => s.trim()).filter(Boolean) as any)}
                          placeholder="React, Node.js..." className="rounded-xl border-slate-200 focus:border-violet-400 h-9" />
                      </div>
                    </div>}
                    {tab === 'banking' && <div className="grid grid-cols-2 gap-4">
                      {F('PAN Number', form.panNo, v => set('panNo',v))}
                      {F('Aadhar (masked)', form.aadharNo, v => set('aadharNo',v))}
                      {F('Bank Name', form.bankName, v => set('bankName',v))}
                      {F('Account Number', form.accountNo, v => set('accountNo',v))}
                      {F('IFSC Code', form.ifsc, v => set('ifsc',v))}
                    </div>}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

            {!done && (
              <div className="px-5 py-4 border-t border-slate-100 flex gap-3 bg-slate-50">
                <Button variant="outline" onClick={onClose} className="flex-1 rounded-xl border-slate-200">Cancel</Button>
                <Button onClick={save} className="flex-1 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Save Changes
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
