import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Briefcase, CreditCard, ChevronRight, ChevronLeft, CheckCircle2, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { type Employee, type EmpRole, type EmpStatus } from '../data/employeeData';

interface Props { isOpen: boolean; onClose: () => void; onAdd: (emp: Employee) => void; existingCount: number; }

type Step = 'personal' | 'job' | 'salary' | 'banking';
const steps: { key: Step; label: string; icon: React.ReactNode }[] = [
  { key: 'personal', label: 'Personal', icon: <User className="w-4 h-4" /> },
  { key: 'job', label: 'Job Info', icon: <Briefcase className="w-4 h-4" /> },
  { key: 'salary', label: 'Salary', icon: <TrendingUp className="w-4 h-4" /> },
  { key: 'banking', label: 'Banking', icon: <CreditCard className="w-4 h-4" /> },
];
const DEPTS = ['FINANCE & ACCOUNTS','HUMAN RESOURCES','IT DEPARTMENT','MANAGEMENT','SALES','MARKETING','OPERATIONS'];
const ROLES: EmpRole[] = ['Admin','Director','HR Manager','Manager','Team Lead','Employee','Intern'];

const blank = {
  name:'',email:'',phone:'',dob:'',gender:'Male',bloodGroup:'O+',address:'',city:'',state:'',
  emergencyContact:'',emergencyPhone:'',designation:'',department:'IT DEPARTMENT',role:'Employee' as EmpRole,
  empType:'Full Time',shift:'General',site:'HEAD OFFICE',reportingTo:'',joinDate:'',status:'Active' as EmpStatus,
  ctc:'',basic:'',hra:'',specialAllowance:'',transportAllowance:'',medicalAllowance:'',pf:'',esi:'',tds:'',
  panNo:'',aadharNo:'',bankName:'',accountNo:'',ifsc:'',
};

export function AddEmployeeModal({ isOpen, onClose, onAdd, existingCount }: Props) {
  const [step, setStep] = useState<Step>('personal');
  const [form, setForm] = useState({ ...blank });
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof blank, v: string) => setForm(f => ({ ...f, [k]: v }));
  const idx = steps.findIndex(s => s.key === step);

  const submit = () => {
    const code = `EMP${String(existingCount + 101).padStart(3,'0')}`;
    onAdd({
      id: `EMP${Date.now()}`, code,
      name: form.name || 'New Employee', email: form.email, phone: form.phone,
      designation: form.designation, role: form.role, department: form.department,
      reportingTo: form.reportingTo,
      joinDate: form.joinDate || new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}),
      dob: form.dob, gender: form.gender as any, bloodGroup: form.bloodGroup,
      address: form.address, city: form.city, state: form.state,
      panNo: form.panNo||'N/A', aadharNo: form.aadharNo||'****-0000',
      bankName: form.bankName||'N/A', accountNo: form.accountNo||'N/A', ifsc: form.ifsc||'N/A',
      status: form.status, empType: form.empType as any, shift: form.shift, site: form.site,
      salary:{
        ctc:+form.ctc||0,basic:+form.basic||0,hra:+form.hra||0,
        specialAllowance:+form.specialAllowance||0,transportAllowance:+form.transportAllowance||0,
        medicalAllowance:+form.medicalAllowance||0,pf:+form.pf||0,esi:+form.esi||0,
        tds:+form.tds||0,professionalTax:2400,otherDeductions:0,
      },
      attendanceSummary:{present:0,absent:0,late:0,leave:0,workingDays:0},
      leaveBalance:{casual:12,sick:10,earned:0},
      skills:[], emergencyContact:form.emergencyContact, emergencyPhone:form.emergencyPhone,
    });
    setDone(true);
    setTimeout(() => { setDone(false); setForm({...blank}); setStep('personal'); onClose(); }, 1300);
  };

  const close = () => { setForm({...blank}); setStep('personal'); setDone(false); onClose(); };

  const F = (label: string, key: keyof typeof blank, ph = '', type = 'text') => (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <Input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={ph||label}
        className="rounded-xl border-slate-200 focus:border-teal-400 focus:ring-teal-400/20 h-9" />
    </div>
  );
  const S = (label: string, key: keyof typeof blank, opts: string[]) => (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <Select value={form[key]} onValueChange={v => set(key, v)}>
        <SelectTrigger className="rounded-xl border-slate-200 h-9 text-sm"><SelectValue placeholder={label} /></SelectTrigger>
        <SelectContent>{opts.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={close} />
          <motion.div initial={{opacity:0,scale:0.95,y:20}} animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0,scale:0.95,y:20}} transition={{type:'spring',damping:28,stiffness:340}}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">

            <div className="bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Add New Employee</h2>
                <p className="text-teal-100 text-xs mt-0.5">Fill in the details to onboard a new team member</p>
              </div>
              <button onClick={close} className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="flex border-b border-slate-100 bg-slate-50">
              {steps.map((s,i) => (
                <button key={s.key} onClick={() => setStep(s.key)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${step===s.key?'text-teal-600 border-b-2 border-teal-500 bg-white':i<idx?'text-teal-500':'text-slate-400'}`}>
                  {i < idx ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.icon} {s.label}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(100vh-280px)]">
              {done ? (
                <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}}
                  className="flex flex-col items-center justify-center py-12">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Employee Added!</h3>
                  <p className="text-slate-500 text-sm mt-1">Now visible in the directory.</p>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div key={step} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-16}} transition={{duration:0.18}}>
                    {step === 'personal' && <div className="grid grid-cols-2 gap-4">
                      {F('Full Name *','name','Enter full name')} {F('Email *','email','email@company.com','email')}
                      {F('Phone','phone','+91 98xxx xxxxx')} {F('Date of Birth','dob','DD/MM/YYYY')}
                      {S('Gender','gender',['Male','Female','Other'])} {S('Blood Group','bloodGroup',['A+','A-','B+','B-','O+','O-','AB+','AB-'])}
                      <div className="col-span-2">{F('Address','address','Street address')}</div>
                      {F('City','city','City')} {F('State','state','State')}
                      {F('Emergency Contact Name','emergencyContact','Name')} {F('Emergency Phone','emergencyPhone','+91 98xxx xxxxx')}
                    </div>}
                    {step === 'job' && <div className="grid grid-cols-2 gap-4">
                      {F('Designation *','designation','e.g. Software Engineer')} {S('Department *','department',DEPTS)}
                      {S('Role *','role',ROLES)} {S('Status','status',['Active','Probation','On Leave','Inactive'])}
                      {S('Employee Type','empType',['Full Time','Part Time','Contract','Intern'])}
                      {S('Shift','shift',['General','Morning','Evening','Night','Flexible'])}
                      {S('Site','site',['HEAD OFFICE','BRANCH OFFICE 1','BRANCH OFFICE 2','REMOTE'])}
                      {F('Reporting To','reportingTo','Manager name')} {F('Join Date','joinDate','DD MMM YYYY')}
                    </div>}
                    {step === 'salary' && <div className="space-y-4">
                      <div className="bg-teal-50 rounded-xl p-3 text-xs text-teal-700 border border-teal-200">Enter annual amounts. Monthly figures are calculated automatically.</div>
                      <div className="grid grid-cols-2 gap-4">
                        {F('Annual CTC (₹)','ctc','0')} {F('Basic (Annual ₹)','basic','0')}
                        {F('HRA (Annual ₹)','hra','0')} {F('Special Allowance (Annual ₹)','specialAllowance','0')}
                        {F('Transport Allowance (Annual ₹)','transportAllowance','0')} {F('Medical Allowance (Annual ₹)','medicalAllowance','0')}
                        {F('PF (Annual ₹)','pf','0')} {F('ESI (Annual ₹)','esi','0')}
                        {F('TDS / Income Tax (Annual ₹)','tds','0')}
                      </div>
                    </div>}
                    {step === 'banking' && <div className="grid grid-cols-2 gap-4">
                      {F('PAN Number','panNo','ABCDE1234F')} {F('Aadhar (Last 4)','aadharNo','****-****-XXXX')}
                      {F('Bank Name','bankName','e.g. HDFC Bank')} {F('Account Number','accountNo','Account number')}
                      {F('IFSC Code','ifsc','e.g. HDFC0001234')}
                    </div>}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

            {!done && (
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
                <Button variant="outline" onClick={() => idx > 0 && setStep(steps[idx-1].key)} disabled={idx===0} className="gap-2 rounded-xl border-slate-200">
                  <ChevronLeft className="w-4 h-4" /> Back
                </Button>
                <div className="flex items-center gap-2">
                  {steps.map((_,i) => <div key={i} className={`h-1.5 rounded-full transition-all ${i===idx?'w-6 bg-teal-500':i<idx?'w-3 bg-teal-300':'w-3 bg-slate-200'}`} />)}
                </div>
                {idx === steps.length-1 ? (
                  <Button onClick={submit} className="gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700">
                    <CheckCircle2 className="w-4 h-4" /> Add Employee
                  </Button>
                ) : (
                  <Button onClick={() => setStep(steps[idx+1].key)} className="gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700">
                    Next <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
