import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Receipt, Plus, Search, Download, Eye, CheckCircle2,
  Clock, AlertTriangle, FileText, ArrowLeft, Printer,
  Send, Calendar, Building2, User, ChevronDown, X
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { exportCSV, exportInvoicePrint } from '../utils/export';

type InvoiceStatus = 'Paid' | 'Sent' | 'Draft' | 'Overdue';

interface InvoiceItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
  amount: number;
}

interface Invoice {
  id: string;
  invoiceNo: string;
  client: string;
  project: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  amount: number;
  paid: number;
  items: InvoiceItem[];
  notes: string;
}

const mockInvoices: Invoice[] = [
  {
    id: 'INV001', invoiceNo: 'INV-2026-041', client: 'TechCorp Ltd.', project: 'ERP System Integration',
    issueDate: '01 Jun 2026', dueDate: '30 Jun 2026', status: 'Paid', amount: 300000, paid: 300000,
    items: [
      { id: '1', description: 'HR Module Development', qty: 1, rate: 150000, amount: 150000 },
      { id: '2', description: 'Finance Module Setup', qty: 1, rate: 100000, amount: 100000 },
      { id: '3', description: 'Testing & Documentation', qty: 1, rate: 50000, amount: 50000 },
    ],
    notes: 'Payment received on 28 Jun 2026. Thank you for the prompt payment.',
  },
  {
    id: 'INV002', invoiceNo: 'INV-2026-042', client: 'Nexus Retail', project: 'Mobile App Redesign',
    issueDate: '15 Jun 2026', dueDate: '15 Jul 2026', status: 'Sent', amount: 120000, paid: 0,
    items: [
      { id: '1', description: 'UX Research & Audit', qty: 1, rate: 40000, amount: 40000 },
      { id: '2', description: 'Wireframe Design', qty: 1, rate: 50000, amount: 50000 },
      { id: '3', description: 'Prototype Delivery', qty: 1, rate: 30000, amount: 30000 },
    ],
    notes: 'Payment due within 30 days of invoice date.',
  },
  {
    id: 'INV003', invoiceNo: 'INV-2026-040', client: 'FinServ Group', project: 'Data Analytics Platform',
    issueDate: '01 May 2026', dueDate: '31 May 2026', status: 'Overdue', amount: 200000, paid: 0,
    items: [
      { id: '1', description: 'Phase 1 Development', qty: 1, rate: 200000, amount: 200000 },
    ],
    notes: 'Payment overdue. Please remit immediately.',
  },
  {
    id: 'INV004', invoiceNo: 'INV-2026-043', client: 'TechCorp Ltd.', project: 'Cloud Migration',
    issueDate: '10 Jun 2026', dueDate: '10 Jul 2026', status: 'Draft', amount: 450000, paid: 0,
    items: [
      { id: '1', description: 'Cloud Architecture Assessment', qty: 1, rate: 80000, amount: 80000 },
      { id: '2', description: 'AWS Setup & Configuration', qty: 1, rate: 200000, amount: 200000 },
      { id: '3', description: 'Data Migration Services', qty: 1, rate: 120000, amount: 120000 },
      { id: '4', description: 'Training & Support (3 months)', qty: 3, rate: 16667, amount: 50000 },
    ],
    notes: 'Draft pending review before sending to client.',
  },
  {
    id: 'INV005', invoiceNo: 'INV-2026-039', client: 'Internal', project: 'HR Portal v2.0',
    issueDate: '01 Mar 2026', dueDate: '31 Mar 2026', status: 'Paid', amount: 80000, paid: 80000,
    items: [
      { id: '1', description: 'Final Deployment & Handover', qty: 1, rate: 80000, amount: 80000 },
    ],
    notes: 'Internal project - payment processed via budget transfer.',
  },
  {
    id: 'INV006', invoiceNo: 'INV-2026-044', client: 'Nexus Retail', project: 'Mobile App Redesign',
    issueDate: '19 Jun 2026', dueDate: '19 Jul 2026', status: 'Draft', amount: 85000, paid: 0,
    items: [
      { id: '1', description: 'UI Design System (Month 2)', qty: 1, rate: 85000, amount: 85000 },
    ],
    notes: '',
  },
];

const statusConfig: Record<InvoiceStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  Paid: { label: 'Paid', color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  Sent: { label: 'Sent', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: <Send className="w-3.5 h-3.5" /> },
  Draft: { label: 'Draft', color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200', icon: <FileText className="w-3.5 h-3.5" /> },
  Overdue: { label: 'Overdue', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
};

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function Invoicing() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');

  const updateStatus = (id: string, status: InvoiceStatus) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status } : inv));
    setSelectedInvoice(prev => prev?.id === id ? { ...prev, status } : prev);
  };

  const filtered = invoices.filter(inv =>
    (statusFilter === 'all' || inv.status === statusFilter) &&
    (inv.invoiceNo.toLowerCase().includes(search.toLowerCase()) ||
     inv.client.toLowerCase().includes(search.toLowerCase()) ||
     inv.project.toLowerCase().includes(search.toLowerCase()))
  );

  const totals = {
    total: invoices.reduce((s, i) => s + i.amount, 0),
    paid: invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0),
    pending: invoices.filter(i => i.status === 'Sent').reduce((s, i) => s + i.amount, 0),
    overdue: invoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0),
  };

  if (selectedInvoice) {
    const cfg = statusConfig[selectedInvoice.status];
    const subtotal = selectedInvoice.items.reduce((s, i) => s + i.amount, 0);
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;

    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 space-y-5">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setSelectedInvoice(null)} className="gap-2 text-slate-600 hover:text-slate-800 rounded-xl">
            <ArrowLeft className="w-4 h-4" /> Back to Invoices
          </Button>
          <div className="ml-auto flex items-center gap-2">
            {selectedInvoice.status === 'Draft' && (
              <Button onClick={() => updateStatus(selectedInvoice.id, 'Sent')}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl gap-2">
                <Send className="w-4 h-4" /> Send Invoice
              </Button>
            )}
            {selectedInvoice.status === 'Sent' && (
              <Button onClick={() => updateStatus(selectedInvoice.id, 'Paid')}
                className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-xl gap-2">
                <CheckCircle2 className="w-4 h-4" /> Mark as Paid
              </Button>
            )}
            <Button variant="outline" onClick={() => {
              const inv = selectedInvoice;
              const sub = inv.items.reduce((s, i) => s + i.amount, 0);
              const g = Math.round(sub * 0.18);
              const tot = sub + g;
              const html = `
                <div style="font-family:sans-serif">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:28px">
                    <div>
                      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
                        <div style="width:48px;height:48px;background:linear-gradient(135deg,#10b981,#0d9488);border-radius:12px;display:flex;align-items:center;justify-content:center">
                          <span style="color:white;font-size:20px">₹</span>
                        </div>
                        <div><h1 style="margin:0;font-size:22px;color:#0f172a">${inv.invoiceNo}</h1><p style="margin:4px 0 0;color:#64748b;font-size:13px">${inv.project}</p></div>
                      </div>
                      <p style="color:#64748b;font-size:13px">Issue Date: <strong>${inv.issueDate}</strong> &nbsp; Due Date: <strong>${inv.dueDate}</strong></p>
                    </div>
                    <div style="background:${inv.status==='Paid'?'#f0fdf4':inv.status==='Overdue'?'#fff1f2':'#f8fafc'};border:1px solid ${inv.status==='Paid'?'#bbf7d0':inv.status==='Overdue'?'#fecdd3':'#e2e8f0'};color:${inv.status==='Paid'?'#15803d':inv.status==='Overdue'?'#be123c':'#475569'};padding:8px 18px;border-radius:10px;font-weight:700;font-size:14px">${inv.status}</div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;background:#f8fafc;padding:18px;border-radius:10px;margin-bottom:24px">
                    <div><h4 style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8">From</h4><strong style="color:#0f172a">HRMS Corp Pvt. Ltd.</strong><br><span style="color:#64748b;font-size:12px">123 Business Park, Mumbai 400001</span><br><span style="color:#64748b;font-size:12px">GSTIN: 27AAAAA0000A1Z5</span></div>
                    <div><h4 style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8">Bill To</h4><strong style="color:#0f172a">${inv.client}</strong><br><span style="color:#64748b;font-size:12px">Accounts Department</span></div>
                  </div>
                  <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
                    <thead><tr style="background:#1e293b"><th style="color:white;padding:11px 14px;text-align:left;font-size:12px">#</th><th style="color:white;padding:11px 14px;text-align:left;font-size:12px">Description</th><th style="color:white;padding:11px 14px;text-align:right;font-size:12px">Qty</th><th style="color:white;padding:11px 14px;text-align:right;font-size:12px">Rate</th><th style="color:white;padding:11px 14px;text-align:right;font-size:12px">Amount</th></tr></thead>
                    <tbody>${inv.items.map((item, i) => `<tr style="border-bottom:1px solid #e2e8f0;background:${i%2===0?'white':'#f8fafc'}"><td style="padding:10px 14px;font-size:13px;color:#64748b">${i+1}</td><td style="padding:10px 14px;font-size:13px;font-weight:600;color:#0f172a">${item.description}</td><td style="padding:10px 14px;font-size:13px;text-align:right;color:#475569">${item.qty}</td><td style="padding:10px 14px;font-size:13px;text-align:right;color:#475569">₹${item.rate.toLocaleString('en-IN')}</td><td style="padding:10px 14px;font-size:13px;font-weight:700;text-align:right;color:#0f172a">₹${item.amount.toLocaleString('en-IN')}</td></tr>`).join('')}</tbody>
                  </table>
                  <div style="text-align:right;width:260px;margin-left:auto">
                    <div style="display:flex;justify-content:space-between;font-size:13px;color:#64748b;padding:4px 0">Subtotal <span>₹${sub.toLocaleString('en-IN')}</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:13px;color:#64748b;padding:4px 0">GST (18%) <span>₹${g.toLocaleString('en-IN')}</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;color:#059669;border-top:2px solid #e2e8f0;padding:10px 0 4px">Total <span>₹${tot.toLocaleString('en-IN')}</span></div>
                  </div>
                  ${inv.notes ? `<div style="margin-top:20px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px 16px;font-size:12px;color:#92400e"><strong>Notes:</strong> ${inv.notes}</div>` : ''}
                </div>`;
              exportInvoicePrint(html, inv.invoiceNo);
            }} className="rounded-xl gap-2 border-slate-200">
              <Printer className="w-4 h-4" /> Print / PDF
            </Button>
            <Button variant="outline" onClick={() => exportCSV([{
              'Invoice No': selectedInvoice.invoiceNo, Client: selectedInvoice.client, Project: selectedInvoice.project,
              'Issue Date': selectedInvoice.issueDate, 'Due Date': selectedInvoice.dueDate, Status: selectedInvoice.status,
              Amount: selectedInvoice.amount, Paid: selectedInvoice.paid,
            }], selectedInvoice.invoiceNo)} className="rounded-xl gap-2 border-slate-200">
              <Download className="w-4 h-4" /> Download CSV
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          {/* Invoice Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white shadow-md">
                  <Receipt className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">{selectedInvoice.invoiceNo}</h1>
                  <p className="text-slate-500 text-sm">{selectedInvoice.project}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-slate-600">
                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-400" /> Issue Date: <strong>{selectedInvoice.issueDate}</strong></div>
                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-400" /> Due Date: <strong>{selectedInvoice.dueDate}</strong></div>
              </div>
            </div>
            <span className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl border ${cfg.bg} ${cfg.color}`}>
              {cfg.icon} {cfg.label}
            </span>
          </div>

          {/* From / To */}
          <div className="grid grid-cols-2 gap-8 mb-8 p-5 bg-slate-50 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">From</p>
              <div className="flex items-center gap-2 mb-1"><Building2 className="w-4 h-4 text-teal-500" /><strong className="text-slate-800">HRMS Corp Pvt. Ltd.</strong></div>
              <p className="text-sm text-slate-500">123 Business Park, Sector 5</p>
              <p className="text-sm text-slate-500">Mumbai, Maharashtra 400001</p>
              <p className="text-sm text-slate-500">GSTIN: 27AAAAA0000A1Z5</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Bill To</p>
              <div className="flex items-center gap-2 mb-1"><User className="w-4 h-4 text-violet-500" /><strong className="text-slate-800">{selectedInvoice.client}</strong></div>
              <p className="text-sm text-slate-500">Accounts Department</p>
              <p className="text-sm text-slate-500">accounts@{selectedInvoice.client.toLowerCase().replace(/[^a-z]/g, '')}.com</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="rounded-xl overflow-hidden border border-slate-200 mb-6">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-800 to-slate-700 text-white">
                  <th className="px-4 py-3 text-left text-sm font-medium">#</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Description</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Qty</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Rate</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedInvoice.items.map((item, i) => (
                  <tr key={item.id} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="px-4 py-3 text-sm text-slate-500">{i + 1}</td>
                    <td className="px-4 py-3 text-sm text-slate-800 font-medium">{item.description}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 text-right">{item.qty}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 text-right">{fmt(item.rate)}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-slate-800 text-right">{fmt(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-6">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm text-slate-600"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="flex justify-between text-sm text-slate-600"><span>GST (18%)</span><span>{fmt(gst)}</span></div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-800"><span>Total</span><span className="text-emerald-600">{fmt(total)}</span></div>
              {selectedInvoice.status === 'Paid' && (
                <div className="flex justify-between text-sm text-teal-600 font-medium"><span>Amount Paid</span><span>{fmt(selectedInvoice.paid)}</span></div>
              )}
            </div>
          </div>

          {selectedInvoice.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <strong>Notes:</strong> {selectedInvoice.notes}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Invoicing</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage client invoices and payments</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => exportCSV(filtered.map(inv => ({
            'Invoice No': inv.invoiceNo, Client: inv.client, Project: inv.project,
            'Issue Date': inv.issueDate, 'Due Date': inv.dueDate, Status: inv.status,
            Amount: inv.amount, Paid: inv.paid,
          })), 'invoices')} className="gap-2 rounded-xl border-slate-200">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-md gap-2 rounded-xl">
            <Plus className="w-4 h-4" /> New Invoice
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Invoiced', value: fmt(totals.total), sub: `${invoices.length} invoices`, color: 'from-slate-100 to-slate-200', textColor: 'text-slate-700', iconBg: 'from-slate-500 to-gray-600' },
          { label: 'Paid', value: fmt(totals.paid), sub: `${invoices.filter(i => i.status === 'Paid').length} invoices`, color: 'from-teal-50 to-cyan-50', textColor: 'text-teal-700', iconBg: 'from-teal-500 to-cyan-600' },
          { label: 'Pending', value: fmt(totals.pending), sub: `${invoices.filter(i => i.status === 'Sent').length} invoices`, color: 'from-blue-50 to-indigo-50', textColor: 'text-blue-700', iconBg: 'from-blue-500 to-indigo-600' },
          { label: 'Overdue', value: fmt(totals.overdue), sub: `${invoices.filter(i => i.status === 'Overdue').length} invoices`, color: 'from-rose-50 to-red-50', textColor: 'text-rose-700', iconBg: 'from-rose-500 to-red-600' },
        ].map(card => (
          <motion.div key={card.label} whileHover={{ y: -2 }} className={`bg-gradient-to-br ${card.color} rounded-2xl p-4 border border-white/80 shadow-sm`}>
            <div className={`text-xl font-bold ${card.textColor}`}>{card.value}</div>
            <div className="text-sm text-slate-600 mt-0.5 font-medium">{card.label}</div>
            <div className="text-xs text-slate-400 mt-1">{card.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search invoice, client..." className="pl-9 rounded-xl border-slate-200 w-64" />
        </div>
        <div className="flex gap-2">
          {(['all', 'Paid', 'Sent', 'Draft', 'Overdue'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-all ${
                statusFilter === s
                  ? s === 'all' ? 'bg-slate-800 text-white' : `${statusConfig[s as InvoiceStatus]?.bg} ${statusConfig[s as InvoiceStatus]?.color} border`
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}>
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Invoice List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-emerald-50/30 border-b border-slate-100">
                {['Invoice No.', 'Client', 'Project', 'Issue Date', 'Due Date', 'Amount', 'Status', ''].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-slate-600">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((inv, i) => {
                  const cfg = statusConfig[inv.status];
                  return (
                    <motion.tr key={inv.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-slate-50 hover:bg-emerald-50/20 transition-colors cursor-pointer group"
                      onClick={() => setSelectedInvoice(inv)}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
                            <Receipt className="w-4 h-4 text-emerald-600" />
                          </div>
                          <span className="font-semibold text-slate-800 text-sm">{inv.invoiceNo}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-700 font-medium">{inv.client}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{inv.project}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{inv.issueDate}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{inv.dueDate}</td>
                      <td className="px-5 py-4">
                        <span className="font-bold text-slate-800 text-sm">{fmt(inv.amount)}</span>
                        {inv.status === 'Paid' && <div className="text-xs text-teal-600 mt-0.5">Fully paid</div>}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${cfg.bg} ${cfg.color}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
