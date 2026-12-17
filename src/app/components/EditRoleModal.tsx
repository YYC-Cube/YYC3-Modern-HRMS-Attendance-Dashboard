import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { type EmpRole } from '../data/employeeData';

const ALL_PERMS = [
  'View All','Edit All','Delete All','Manage Users','Manage Roles','Manage Employees',
  'System Settings','Export Data','Approve Leave','Approve Payroll','Process Payroll',
  'View Reports','View Attendance','Mark Attendance','View Team','View Team Salary',
  'View Own Profile','Apply Leave','View Own Payslip','View Own Attendance',
];

const roleColors: Record<EmpRole, string> = {
  Admin:'from-rose-500 to-pink-600', Director:'from-violet-500 to-purple-600',
  'HR Manager':'from-teal-500 to-cyan-600', Manager:'from-indigo-500 to-blue-600',
  'Team Lead':'from-amber-500 to-orange-500', Employee:'from-emerald-500 to-green-600', Intern:'from-slate-400 to-gray-500',
};

interface Props {
  role: { role: EmpRole; description: string; permissions: string[] } | null;
  onClose: () => void;
  onSave: (role: EmpRole, updates: { description: string; permissions: string[] }) => void;
}

export function EditRoleModal({ role, onClose, onSave }: Props) {
  const [desc, setDesc] = useState('');
  const [perms, setPerms] = useState<string[]>([]);
  const [custom, setCustom] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (role) { setDesc(role.description); setPerms([...role.permissions]); setSaved(false); } }, [role]);

  const toggle = (p: string) => setPerms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  const addCustom = () => { const t = custom.trim(); if (t && !perms.includes(t)) setPerms(p => [...p, t]); setCustom(''); };

  const save = () => {
    if (!role) return;
    onSave(role.role, { description: desc, permissions: perms });
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 900);
  };

  return (
    <AnimatePresence>
      {role && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{opacity:0,scale:0.95,y:16}} animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0,scale:0.95,y:16}} transition={{type:'spring',damping:28,stiffness:340}}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">

            <div className={`bg-gradient-to-r ${roleColors[role.role]} px-6 py-4 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center"><Shield className="w-5 h-5 text-white" /></div>
                <div>
                  <h2 className="text-lg font-bold text-white">Edit Role: {role.role}</h2>
                  <p className="text-white/70 text-xs mt-0.5">Modify permissions and description</p>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="p-5 space-y-5 overflow-y-auto max-h-[calc(100vh-200px)]">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-slate-700">Role Description</Label>
                <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={2}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20 resize-none" />
              </div>

              <div>
                <Label className="text-sm font-medium text-slate-700 mb-3 block">Permissions</Label>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_PERMS.map(p => (
                    <button key={p} onClick={() => toggle(p)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-left transition-all border ${
                        perms.includes(p) ? 'bg-teal-50 border-teal-300 text-teal-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}>
                      <div className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 transition-all ${perms.includes(p) ? 'bg-teal-500' : 'border border-slate-300'}`}>
                        {perms.includes(p) && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      {p}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <Input value={custom} onChange={e => setCustom(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addCustom()}
                    placeholder="Add custom permission..." className="rounded-xl border-slate-200 focus:border-teal-400 h-9 text-sm" />
                  <Button onClick={addCustom} size="sm" variant="outline" className="rounded-xl border-teal-300 text-teal-600 hover:bg-teal-50 gap-1 shrink-0">
                    <Plus className="w-3.5 h-3.5" /> Add
                  </Button>
                </div>
                {perms.filter(p => !ALL_PERMS.includes(p)).length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {perms.filter(p => !ALL_PERMS.includes(p)).map(p => (
                      <span key={p} className="inline-flex items-center gap-1 bg-violet-50 border border-violet-200 text-violet-700 text-xs px-2.5 py-1 rounded-lg">
                        {p} <button onClick={() => toggle(p)}><Trash2 className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-xs text-slate-400 mt-3">{perms.length} permission{perms.length !== 1 ? 's' : ''} selected</p>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-slate-100 flex gap-3 bg-slate-50">
              <Button variant="outline" onClick={onClose} className="flex-1 rounded-xl border-slate-200">Cancel</Button>
              <Button onClick={save} className={`flex-1 rounded-xl gap-2 text-white transition-all ${saved ? 'bg-teal-500' : 'bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700'}`}>
                {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : 'Save Changes'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
