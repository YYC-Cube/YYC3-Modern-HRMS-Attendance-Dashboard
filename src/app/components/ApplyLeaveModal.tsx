import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { employee: string; leaveType: string; fromDate: string; toDate: string; reason: string }) => void;
}

export function ApplyLeaveModal({ isOpen, onClose, onSubmit }: Props) {
  const [form, setForm] = useState({ employee:'', leaveType:'Casual', fromDate:'', toDate:'', reason:'' });
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof form, v: string) => setForm(f => ({...f, [k]: v}));

  const submit = () => {
    if (!form.fromDate || !form.toDate || !form.reason) return;
    onSubmit(form);
    setDone(true);
    setTimeout(() => { setDone(false); setForm({ employee:'', leaveType:'Casual', fromDate:'', toDate:'', reason:'' }); onClose(); }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{opacity:0,scale:0.95,y:16}} animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0,scale:0.95,y:16}} transition={{type:'spring',damping:28,stiffness:340}}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">

            <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center"><Calendar className="w-5 h-5 text-white" /></div>
                <div>
                  <h2 className="text-lg font-bold text-white">Apply for Leave</h2>
                  <p className="text-amber-100 text-xs mt-0.5">Submit a new leave request</p>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="p-5 space-y-4">
              {done ? (
                <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}}
                  className="flex flex-col items-center py-8">
                  <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="font-bold text-slate-800">Leave Applied!</h3>
                  <p className="text-sm text-slate-500 mt-1">Your request is pending approval.</p>
                </motion.div>
              ) : <>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-slate-600">Your Name</Label>
                  <Input value={form.employee} onChange={e => set('employee', e.target.value)} placeholder="Your name"
                    className="rounded-xl border-slate-200 focus:border-amber-400 h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-slate-600">Leave Type</Label>
                  <Select value={form.leaveType} onValueChange={v => set('leaveType', v)}>
                    <SelectTrigger className="rounded-xl border-slate-200 h-9 text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Casual','Sick','Earned','LWP','Maternity','Paternity'].map(o =>
                        <SelectItem key={o} value={o}>{o} Leave</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">From Date</Label>
                    <Input type="date" value={form.fromDate} onChange={e => set('fromDate', e.target.value)}
                      className="rounded-xl border-slate-200 focus:border-amber-400 h-9 text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">To Date</Label>
                    <Input type="date" value={form.toDate} onChange={e => set('toDate', e.target.value)}
                      className="rounded-xl border-slate-200 focus:border-amber-400 h-9 text-sm" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-slate-600">Reason *</Label>
                  <textarea value={form.reason} onChange={e => set('reason', e.target.value)} rows={3}
                    placeholder="Briefly describe the reason for leave..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 resize-none" />
                </div>
              </>}
            </div>

            {!done && (
              <div className="px-5 py-4 border-t border-slate-100 flex gap-3 bg-slate-50">
                <Button variant="outline" onClick={onClose} className="flex-1 rounded-xl border-slate-200">Cancel</Button>
                <Button onClick={submit} disabled={!form.fromDate || !form.toDate || !form.reason}
                  className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Submit Request
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
