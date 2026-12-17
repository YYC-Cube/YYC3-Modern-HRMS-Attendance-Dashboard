export function exportCSV(rows: Record<string, unknown>[], filename: string) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => escape(r[h])).join(','))].join('\n');
  downloadBlob(csv, `${filename}.csv`, 'text/csv');
}

export function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function printElement(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) return;
  win.document.write(`
    <html><head><title>Print</title>
    <style>
      body { font-family: sans-serif; font-size: 13px; color: #1e293b; padding: 24px; }
      table { width: 100%; border-collapse: collapse; }
      th { background: #1e293b; color: white; padding: 10px 12px; text-align: left; font-size: 12px; }
      td { padding: 9px 12px; border-bottom: 1px solid #e2e8f0; }
      tr:nth-child(even) td { background: #f8fafc; }
      .badge { display: inline-block; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
      @media print { button { display: none; } }
    </style></head><body>
    ${el.innerHTML}
    </body></html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); win.close(); }, 500);
}

export function exportInvoicePrint(invoiceHTML: string, invoiceNo: string) {
  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) return;
  win.document.write(`
    <html><head><title>${invoiceNo}</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Segoe UI', sans-serif; font-size: 13px; color: #1e293b; background: white; }
      .invoice-wrap { max-width: 820px; margin: 0 auto; padding: 40px 48px; }
      h1 { font-size: 28px; color: #0f172a; }
      .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
      .badge { padding: 6px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0; }
      .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; background: #f8fafc; padding: 20px 24px; border-radius: 12px; margin-bottom: 28px; }
      .meta-block h4 { font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #94a3b8; margin-bottom: 8px; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
      thead tr { background: #1e293b; }
      th { color: white; padding: 11px 14px; text-align: left; font-size: 12px; }
      td { padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
      tr:nth-child(even) td { background: #f8fafc; }
      .totals { float: right; width: 260px; }
      .totals-row { display: flex; justify-content: space-between; padding: 5px 0; font-size: 13px; color: #475569; }
      .totals-row.total { border-top: 2px solid #e2e8f0; margin-top: 6px; padding-top: 10px; font-weight: 700; font-size: 15px; color: #0f172a; }
      .notes { clear: both; margin-top: 24px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 14px 18px; font-size: 12px; color: #92400e; }
      @media print { .no-print { display: none !important; } }
    </style></head><body>
    <div class="invoice-wrap">${invoiceHTML}</div>
    <div class="no-print" style="text-align:center;padding:20px">
      <button onclick="window.print()" style="background:#0f172a;color:white;padding:10px 24px;border:none;border-radius:8px;cursor:pointer;font-size:14px">Print / Save as PDF</button>
    </div>
    </body></html>
  `);
  win.document.close();
  win.focus();
}
