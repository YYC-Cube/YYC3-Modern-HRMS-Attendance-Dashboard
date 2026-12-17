import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet, Download, CheckCircle2, Clock, AlertCircle,
  Search, ArrowLeft, Printer, TrendingUp,
  CreditCard, Play
} from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { employees, type Employee } from '../data/employeeData';
import { exportCSV, exportInvoicePrint } from '../utils/export';

type PayrollStatus = 'Processed' | 'Pending' | 'On Hold';

interface PayrollRecord {
  empId: string;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  status: PayrollStatus;
}

const statusConfig: Record<PayrollStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Processed: { color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  Pending: { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <Clock className="w-3.5 h-3.5" /> },
  'On Hold': { color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200', icon: <AlertCircle className="w-3.5 h-3.5" /> },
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

const fmtFull = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const getInitials = (name: string) => name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();

const months = [
  { value: 'june-2026', label: 'June 2026' },
  { value: 'may-2026', label: 'May 2026' },
  { value: 'april-2026', label: 'April 2026' },
  { value: 'march-2026', label: 'March 2026' },
];

const getRecords = (month: string): PayrollRecord[] =>
  employees.map(emp => {
    const gross = Math.round((emp.salary.basic + emp.salary.hra + emp.salary.specialAllowance +
      emp.salary.transportAllowance + emp.salary.medicalAllowance) / 12);
    const deductions = Math.round((emp.salary.pf + emp.salary.esi + emp.salary.tds +
      emp.salary.professionalTax + emp.salary.otherDeductions) / 12);
    return {
      empId: emp.id, grossSalary: gross, deductions, netSalary: gross - deductions,
      status: emp.status === 'Inactive' ? 'On Hold' : month === 'june-2026' ? 'Processed' : 'Pending',
    };
  });

function generatePayslipHTML(emp: Employee, monthLabel: string) {
  const gross = Math.round((emp.salary.basic + emp.salary.hra + emp.salary.specialAllowance +
    emp.salary.transportAllowance + emp.salary.medicalAllowance) / 12);
  const deductions = Math.round((emp.salary.pf + emp.salary.esi + emp.salary.tds +
    emp.salary.professionalTax + emp.salary.otherDeductions) / 12);
  const net = gross - deductions;
  const row = (l: string, v: string) =>
    `<tr><td style="padding:8px 14px;color:#475569;font-size:13px">${l}</td><td style="padding:8px 14px;text-align:right;font-weight:600;color:#475569;font-size:13px">${v}</td></tr>`;
  return `
    <div style="font-family:'Segoe UI',sans-serif;max-width:760px;margin:0 auto">
      <div style="background:linear-gradient(135deg,#0f172a,#1e3a5f);color:white;padding:32px 40px;border-radius:16px 16px 0 0;display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-size:22px;font-weight:800">HRMS Corp Pvt. Ltd.</div><div style="font-size:12px;color:#94a3b8;margin-top:4px">123 Business Park, Mumbai</div></div>
        <div style="text-align:right"><div style="font-weight:700;color:#5eead4;font-size:16px">SALARY SLIP</div><div style="font-size:13px;color:#94a3b8">${monthLabel}</div></div>
      </div>
      <div style="background:#f8fafc;padding:20px 40px;border:1px solid #e2e8f0;border-top:none">
        <div style="font-size:18px;font-weight:700;color:#0f172a">${emp.name}</div>
        <div style="color:#64748b;font-size:13px">${emp.designation} &middot; ${emp.department} &middot; ${emp.code}</div>
        <div style="display:flex;gap:16px;margin-top:12px">
          ${[['PAN', emp.panNo], ['Bank', emp.bankName], ['Account', emp.accountNo], ['IFSC', emp.ifsc]].map(([l, v]) =>
    `<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:8px 12px;font-size:12px"><span style="color:#94a3b8">${l}: </span><strong>${v}</strong></div>`).join('')}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;border:1px solid #e2e8f0;border-top:none">
        <div style="border-right:1px solid #e2e8f0">
          <div style="background:#f0fdf4;padding:10px 14px;font-size:12px;font-weight:700;text-transform:uppercase;color:#166534">Earnings</div>
          <table style="width:100%;border-collapse:collapse">
            ${row('Basic Salary', fmtFull(Math.round(emp.salary.basic / 12)))}
            ${row('House Rent Allowance', fmtFull(Math.round(emp.salary.hra / 12)))}
            ${row('Special Allowance', fmtFull(Math.round(emp.salary.specialAllowance / 12)))}
            ${row('Transport Allowance', fmtFull(Math.round(emp.salary.transportAllowance / 12)))}
            ${row('Medical Allowance', fmtFull(Math.round(emp.salary.medicalAllowance / 12)))}
            <tr style="background:#f0fdf4"><td style="padding:10px 14px;font-weight:700;color:#166534">Gross Earnings</td><td style="padding:10px 14px;text-align:right;font-weight:800;color:#166534;font-size:14px">${fmtFull(gross)}</td></tr>
          </table>
        </div>
        <div>
          <div style="background:#fff1f2;padding:10px 14px;font-size:12px;font-weight:700;text-transform:uppercase;color:#9f1239">Deductions</div>
          <table style="width:100%;border-collapse:collapse">
            ${row('Provident Fund (PF)', emp.salary.pf > 0 ? fmtFull(Math.round(emp.salary.pf / 12)) : '&mdash;')}
            ${row('ESI', emp.salary.esi > 0 ? fmtFull(Math.round(emp.salary.esi / 12)) : '&mdash;')}
            ${row('TDS / Income Tax', emp.salary.tds > 0 ? fmtFull(Math.round(emp.salary.tds / 12)) : '&mdash;')}
            ${row('Professional Tax', emp.salary.professionalTax > 0 ? fmtFull(Math.round(emp.salary.professionalTax / 12)) : '&mdash;')}
            ${row('Other Deductions', emp.salary.otherDeductions > 0 ? fmtFull(Math.round(emp.salary.otherDeductions / 12)) : '&mdash;')}
            <tr style="background:#fff1f2"><td style="padding:10px 14px;font-weight:700;color:#9f1239">Total Deductions</td><td style="padding:10px 14px;text-align:right;font-weight:800;color:#9f1239;font-size:14px">${fmtFull(deductions)}</td></tr>
          </table>
        </div>
      </div>
      <div style="background:linear-gradient(135deg,#0f766e,#0891b2);color:white;padding:24px 40px;border-radius:0 0 16px 16px;display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-size:13px;color:#99f6e4">NET PAY (Take-Home)</div><div style="font-size:32px;font-weight:800;margin-top:4px">${fmtFull(net)}</div></div>
        <div style="text-align:right"><div style="font-size:12px;color:#99f6e4">Credited to ${emp.bankName}</div><div style="font-weight:600">${emp.accountNo}</div><div style="font-size:12px;color:#99f6e4;margin-top:8px">Computer generated — no signature required</div></div>
      </div>
    </div>`;
}

interface PayrollProps { defaultEmployee?: Employee | null; }

export function Payroll({ defaultEmployee }: PayrollProps) {
  const [selectedMonth, setSelectedMonth] = useState('june-2026');
  const [search, setSearch] = useState('');
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(defaultEmployee ?? null);
  const [processing, setProcessing] = useState(false);

  const records = getRecords(selectedMonth);
  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.code.toLowerCase().includes(search.toLowerCase())
  );
  const totalGross = records.reduce((s, r) => s + r.grossSalary, 0);
  const totalNet = records.reduce((s, r) => s + r.netSalary, 0);
  const totalDeductions = records.reduce((s, r) => s + r.deductions, 0);
  const processedCount = records.filter(r => r.status === 'Processed').length;
  const monthLabel = months.find(m => m.value === selectedMonth)?.label ?? '';

  const openPayslip = (emp: Employee) => {
    exportInvoicePrint(generatePayslipHTML(emp, monthLabel), `${emp.name} Payslip`);
  };

  const processPayroll = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
  };

  if (selectedEmp) {
    const emp = selectedEmp;
    const gross = Math.round((emp.salary.basic + emp.salary.hra + emp.salary.specialAllowance +
      emp.salary.transportAllowance + emp.salary.medicalAllowance) / 12);
    const deductions = Math.round((emp.salary.pf + emp.salary.esi + emp.salary.tds +
      emp.salary.professionalTax + emp.salary.otherDeductions) / 12);
    const net = gross - deductions;
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 space-y-5">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setSelectedEmp(null)} className="gap-2 text-slate-600 hover:text-slate-800 rounded-xl">
            <ArrowLeft className="w-4 h-4" /> Back to Payroll
          </Button>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" onClick={() => openPayslip(emp)} className="gap-2 rounded-xl border-slate-200">
              <Printer className="w-4 h-4" /> Print Payslip
            </Button>
            <Button onClick={() => openPayslip(emp)} className="gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white">
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
        </div>
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="w-14 h-14 ring-2 ring-white/30">
              <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department] || 'from-teal-500 to-cyan-600'} text-white font-bold text-lg`}>
                {getInitials(emp.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{emp.name}</h2>
              <p className="text-slate-300 text-sm">{emp.designation} &middot; {emp.code}</p>
              <p className="text-slate-400 text-xs mt-0.5">{emp.department}</p>
            </div>
          </div>
          <div className="text-right"><p className="text-slate-400 text-sm">Payslip for</p><p className="text-lg font-bold text-teal-300">{monthLabel}</p></div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-5 border border-teal-200">
            <p className="text-sm text-teal-600 font-medium">Gross Earnings</p>
            <p className="text-2xl font-bold text-teal-800 mt-1">{fmtFull(gross)}</p>
          </div>
          <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-2xl p-5 border border-rose-200">
            <p className="text-sm text-rose-600 font-medium">Total Deductions</p>
            <p className="text-2xl font-bold text-rose-800 mt-1">{fmtFull(deductions)}</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-5 border border-emerald-200">
            <p className="text-sm text-emerald-600 font-medium">Net Take-Home</p>
            <p className="text-2xl font-bold text-emerald-800 mt-1">{fmtFull(net)}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-teal-50 border-b border-teal-100"><h3 className="font-semibold text-teal-800 flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Earnings</h3></div>
            <div className="divide-y divide-slate-100">
              {[['Basic Salary', emp.salary.basic], ['HRA', emp.salary.hra], ['Special Allowance', emp.salary.specialAllowance], ['Transport Allowance', emp.salary.transportAllowance], ['Medical Allowance', emp.salary.medicalAllowance]].map(([l, v]) => (
                <div key={String(l)} className="flex justify-between px-5 py-3 text-sm"><span className="text-slate-600">{l}</span><span className="font-semibold text-teal-700">{fmtFull(Math.round(Number(v) / 12))}</span></div>
              ))}
              <div className="flex justify-between px-5 py-3.5 bg-teal-50"><span className="font-bold text-teal-800">Gross Total</span><span className="font-bold text-teal-800">{fmtFull(gross)}</span></div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-rose-50 border-b border-rose-100"><h3 className="font-semibold text-rose-800 flex items-center gap-2"><CreditCard className="w-4 h-4" /> Deductions</h3></div>
            <div className="divide-y divide-slate-100">
              {[['Provident Fund (PF)', emp.salary.pf], ['ESI', emp.salary.esi], ['TDS / Income Tax', emp.salary.tds], ['Professional Tax', emp.salary.professionalTax], ['Other', emp.salary.otherDeductions]].map(([l, v]) => (
                <div key={String(l)} className="flex justify-between px-5 py-3 text-sm"><span className="text-slate-600">{l}</span><span className={`font-semibold ${Number(v) > 0 ? 'text-rose-600' : 'text-slate-300'}`}>{Number(v) > 0 ? fmtFull(Math.round(Number(v) / 12)) : '—'}</span></div>
              ))}
              <div className="flex justify-between px-5 py-3.5 bg-rose-50"><span className="font-bold text-rose-800">Total Deductions</span><span className="font-bold text-rose-800">{fmtFull(deductions)}</span></div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 flex items-center justify-between text-white">
          <div><p className="text-emerald-100 text-sm">NET PAY &mdash; {monthLabel}</p><p className="text-4xl font-bold mt-1">{fmtFull(net)}</p></div>
          <div className="text-right"><p className="text-emerald-100 text-sm">Credited to</p><p className="font-semibold">{emp.bankName}</p><p className="text-emerald-100 text-sm">{emp.accountNo}</p></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-slate-800">Payroll</h1><p className="text-slate-500 text-sm mt-0.5">Monthly salary processing and payslips</p></div>
        <div className="flex items-center gap-3">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-40 rounded-xl border-slate-200"><SelectValue /></SelectTrigger>
            <SelectContent>{months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}</SelectContent>
          </Select>
          <Button variant="outline" onClick={() => exportCSV(filtered.map(e => {
            const r = records.find(r => r.empId === e.id)!;
            return { Code: e.code, Name: e.name, Department: e.department, Gross: r.grossSalary, Deductions: r.deductions, Net: r.netSalary, Status: r.status };
          }), `payroll_${selectedMonth}`)} className="gap-2 rounded-xl border-slate-200">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button onClick={processPayroll} disabled={processing || processedCount === records.length}
            className="gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700 shadow-md min-w-36">
            {processing
              ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Processing...</>
              : processedCount === records.length
              ? <><CheckCircle2 className="w-4 h-4" /> All Processed</>
              : <><Play className="w-4 h-4" /> Process Payroll</>}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Net Payroll', value: fmtFull(totalNet), sub: `${employees.length} employees`, icon: Wallet, bg: 'from-teal-50 to-cyan-50', text: 'text-teal-700', iconBg: 'from-teal-500 to-cyan-600' },
          { label: 'Total Gross', value: fmtFull(totalGross), sub: 'Before deductions', icon: TrendingUp, bg: 'from-violet-50 to-purple-50', text: 'text-violet-700', iconBg: 'from-violet-500 to-purple-600' },
          { label: 'Total Deductions', value: fmtFull(totalDeductions), sub: 'PF + TDS + ESI + PT', icon: CreditCard, bg: 'from-rose-50 to-red-50', text: 'text-rose-700', iconBg: 'from-rose-500 to-red-600' },
          { label: 'Processed', value: `${processedCount}/${records.length}`, sub: 'Disbursed', icon: CheckCircle2, bg: 'from-emerald-50 to-green-50', text: 'text-emerald-700', iconBg: 'from-emerald-500 to-green-600' },
        ].map(s => (
          <motion.div key={s.label} whileHover={{ y: -2 }} className={`bg-gradient-to-br ${s.bg} rounded-2xl p-4 border border-white/80 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-xl font-bold ${s.text}`}>{s.value}</div>
                <div className="text-sm text-slate-600 font-medium mt-0.5">{s.label}</div>
                <div className="text-xs text-slate-400 mt-1">{s.sub}</div>
              </div>
              <div className={`w-10 h-10 bg-gradient-to-br ${s.iconBg} rounded-xl flex items-center justify-center text-white shadow-md`}>
                <s.icon className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="pl-9 rounded-xl border-slate-200 w-64" />
        </div>
        <span className="ml-auto text-sm text-slate-500">{filtered.length} employees</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-teal-50/30 border-b border-slate-100">
              {['Employee', 'Department', 'Emp Type', 'Gross Salary', 'Deductions', 'Net Salary', 'Status', ''].map(h => (
                <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold text-slate-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((emp, i) => {
                const record = records.find(r => r.empId === emp.id);
                if (!record) return null;
                const cfg = statusConfig[record.status];
                return (
                  <motion.tr key={emp.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-50 hover:bg-teal-50/20 transition-colors cursor-pointer group"
                    onClick={() => setSelectedEmp(emp)}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                          <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department] || 'from-teal-500 to-cyan-600'} text-white text-xs font-semibold`}>
                            {getInitials(emp.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div><div className="text-sm font-semibold text-slate-800">{emp.name}</div><div className="text-xs text-slate-400">{emp.code}</div></div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{emp.department}</span></td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">{emp.empType}</td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-slate-700">{fmtFull(record.grossSalary)}</td>
                    <td className="px-4 py-3.5 text-sm font-medium text-rose-600">{record.deductions > 0 ? `- ${fmtFull(record.deductions)}` : '—'}</td>
                    <td className="px-4 py-3.5"><span className="text-sm font-bold text-teal-700">{fmtFull(record.netSalary)}</span></td>
                    <td className="px-4 py-3.5"><span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${cfg.bg} ${cfg.color}`}>{cfg.icon} {record.status}</span></td>
                    <td className="px-4 py-3.5">
                      <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); openPayslip(emp); }}
                        className="gap-1.5 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-teal-600 hover:bg-teal-50">
                        <Download className="w-3.5 h-3.5" /> Payslip
                      </Button>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
