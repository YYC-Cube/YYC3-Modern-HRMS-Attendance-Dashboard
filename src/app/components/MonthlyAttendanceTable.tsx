import { useState } from 'react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type AttStatus = 'P' | 'A' | 'L' | 'H' | 'WO' | 'LWP' | 'NA' | 'HR' | 'OD' | 'CL' | 'SL';

interface AttendanceData { [key: string]: AttStatus }
interface Employee {
  id: string; name: string; department: string; empStatus: string; attendance: AttendanceData;
}

function makeAtt(pattern: AttStatus[]): AttendanceData {
  const out: AttendanceData = {};
  for (let i = 1; i <= 31; i++) out[i.toString()] = pattern[(i - 1) % pattern.length];
  return out;
}

const allEmployees: Employee[] = [
  { id: 'E/AAA/001', name: 'Rohit Gupta', department: 'FINANCE', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','A','P','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/002', name: 'Anilkumar Chatrkar', department: 'HR', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','L','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/003', name: 'Sushil Kumar', department: 'HR', empStatus: 'Active', attendance: makeAtt(['P','L','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','A','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/004', name: 'Prem Prakash Patitak', department: 'IT', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','OD','P','P','P','P','WO']) },
  { id: 'E/AAA/005', name: 'Sunidya Cshikarn', department: 'MANAGEMENT', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','A','P','WO','P','P','P','P','CL','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/006', name: 'Ravi Verma', department: 'SALES', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','L','P','P','P','P','P','P','WO','P','P','P','P','A','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/007', name: 'Neha Kumari', department: 'MARKETING', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','SL','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/008', name: 'Arun Mehta', department: 'IT', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','HR','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','P','OD','P','P','P','WO']) },
  { id: 'E/AAA/009', name: 'Priya Sharma', department: 'FINANCE', empStatus: 'Active', attendance: makeAtt(['P','P','WO','A','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','A','WO']) },
  { id: 'E/AAA/010', name: 'Kiran Joshi', department: 'OPERATIONS', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','LWP','P','P','P','P','P','WO','P','P','P','A','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/011', name: 'Vikram Rao', department: 'OPERATIONS', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/012', name: 'Meera Singh', department: 'HR', empStatus: 'Intern', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','A','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/013', name: 'Deepak Kumar', department: 'IT', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','L','P','P','P','WO','P','P','P','P','P','P','P','WO','A','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/014', name: 'Pooja Reddy', department: 'FINANCE', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/015', name: 'Amit Patel', department: 'SALES', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','CL','P','P','P','P','P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','L','WO']) },
  { id: 'E/AAA/016', name: 'Sunita Verma', department: 'ADMIN', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','A','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/AAA/017', name: 'Rajesh Nair', department: 'MANAGEMENT', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','OD','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/BAA/001', name: 'Lokesh Pandey', department: 'STORE', empStatus: 'Ex-Employee', attendance: makeAtt(['NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA','NA']) },
  { id: 'E/BAA/002', name: 'Santosh Yadav', department: 'STORE', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','P','P','P','SL','P','WO','P','P','P','P','P','WO']) },
  { id: 'E/BAA/003', name: 'Kavitha Nair', department: 'MARKETING', empStatus: 'Active', attendance: makeAtt(['P','P','WO','P','P','P','P','P','P','WO','P','P','P','P','P','P','P','WO','P','L','P','P','P','P','WO','P','P','P','P','P','WO']) },
];

const ITEMS_PER_PAGE = 8;

const getDaysInMonth = () => {
  const days = [];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 1; i <= 31; i++) {
    const date = new Date(2024, 7, i);
    days.push({ day: i, dayName: daysOfWeek[date.getDay()] });
  }
  return days;
};

const statusConfig: Record<string, { bg: string; text: string }> = {
  P:   { bg: 'bg-emerald-100 hover:bg-emerald-200', text: 'text-emerald-800' },
  A:   { bg: 'bg-red-100 hover:bg-red-200', text: 'text-red-800' },
  L:   { bg: 'bg-orange-100 hover:bg-orange-200', text: 'text-orange-800' },
  H:   { bg: 'bg-blue-100 hover:bg-blue-200', text: 'text-blue-800' },
  WO:  { bg: 'bg-purple-100 hover:bg-purple-200', text: 'text-purple-800' },
  LWP: { bg: 'bg-yellow-100 hover:bg-yellow-200', text: 'text-yellow-800' },
  NA:  { bg: 'bg-gray-100 hover:bg-gray-200', text: 'text-gray-500' },
  HR:  { bg: 'bg-indigo-100 hover:bg-indigo-200', text: 'text-indigo-800' },
  OD:  { bg: 'bg-teal-100 hover:bg-teal-200', text: 'text-teal-800' },
  CL:  { bg: 'bg-pink-100 hover:bg-pink-200', text: 'text-pink-800' },
  SL:  { bg: 'bg-rose-100 hover:bg-rose-200', text: 'text-rose-800' },
};

const deptColors: Record<string, string> = {
  FINANCE: 'from-violet-500 to-purple-600',
  HR: 'from-teal-500 to-cyan-600',
  IT: 'from-indigo-500 to-blue-600',
  MANAGEMENT: 'from-emerald-500 to-green-600',
  SALES: 'from-amber-500 to-orange-500',
  MARKETING: 'from-rose-500 to-pink-600',
  OPERATIONS: 'from-slate-500 to-gray-600',
  ADMIN: 'from-sky-500 to-blue-600',
  STORE: 'from-cyan-500 to-teal-600',
};

export function MonthlyAttendanceTable({ filters }: { filters?: any }) {
  const [currentPage, setCurrentPage] = useState(1);
  const days = getDaysInMonth();

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const totalPages = Math.ceil(allEmployees.length / ITEMS_PER_PAGE);
  const paginated = allEmployees.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getSummary = (att: AttendanceData) => ({
    present: Object.values(att).filter(v => v === 'P').length,
    absent: Object.values(att).filter(v => v === 'A').length,
    weekOff: Object.values(att).filter(v => v === 'WO').length,
  });

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-teal-50/30 border-b border-slate-100">
              <th className="w-10 text-center font-semibold text-slate-600 px-3 py-3 sticky left-0 bg-slate-50">#</th>
              <th className="min-w-[180px] font-semibold text-slate-600 px-3 py-3 sticky left-10 bg-slate-50">Employee</th>
              <th className="min-w-[110px] font-semibold text-slate-600 px-3 py-3 sticky left-[190px] bg-slate-50">Department</th>
              <th className="min-w-[80px] font-semibold text-slate-600 px-3 py-3 sticky left-[300px] bg-slate-50">Status</th>
              {days.map(day => (
                <th key={day.day} className={`w-10 text-center font-semibold text-slate-600 px-1 py-2 ${day.dayName === 'Sun' ? 'bg-purple-50/60' : ''}`}>
                  <div className="text-[10px] font-bold">{day.day}</div>
                  <div className="text-[9px] text-slate-400">{day.dayName}</div>
                </th>
              ))}
              <th className="min-w-[80px] font-semibold text-slate-600 px-3 py-3">Summary</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((emp, index) => {
              const summary = getSummary(emp.attendance);
              return (
                <tr key={emp.id} className="border-b border-slate-50 hover:bg-teal-50/10 transition-colors">
                  <td className="text-center px-3 py-2.5 sticky left-0 bg-white border-r border-slate-100">
                    <div className="w-6 h-6 bg-slate-100 rounded-md flex items-center justify-center text-[10px] font-semibold text-slate-500 mx-auto">
                      {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 sticky left-10 bg-white border-r border-slate-100">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-7 h-7 ring-1 ring-white shadow-sm shrink-0">
                        <AvatarFallback className={`bg-gradient-to-br ${deptColors[emp.department] || 'from-slate-400 to-gray-500'} text-white text-[9px] font-bold`}>
                          {getInitials(emp.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-slate-800 whitespace-nowrap">{emp.name}</div>
                        <div className="text-slate-400 whitespace-nowrap">{emp.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 sticky left-[190px] bg-white border-r border-slate-100">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-medium whitespace-nowrap">{emp.department}</span>
                  </td>
                  <td className="px-3 py-2.5 sticky left-[300px] bg-white border-r border-slate-100">
                    <Badge className={emp.empStatus === 'Active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200 text-[10px] px-1.5 py-0.5' : emp.empStatus === 'Intern' ? 'bg-blue-100 text-blue-700 border-blue-200 text-[10px] px-1.5 py-0.5' : 'bg-gray-100 text-gray-600 border-gray-200 text-[10px] px-1.5 py-0.5'}>
                      {emp.empStatus}
                    </Badge>
                  </td>
                  {days.map(day => {
                    const status = emp.attendance[day.day.toString()] || 'NA';
                    const cfg = statusConfig[status] || statusConfig['NA'];
                    return (
                      <td key={day.day} className={`text-center p-1 ${day.dayName === 'Sun' ? 'bg-purple-50/30' : ''}`}>
                        <div className={`w-7 h-7 rounded-md flex items-center justify-center font-semibold cursor-pointer transition-colors ${cfg.bg} ${cfg.text}`}>
                          {status}
                        </div>
                      </td>
                    );
                  })}
                  <td className="px-3 py-2.5 bg-white border-l border-slate-100">
                    <div className="flex flex-col gap-0.5 text-[10px]">
                      <span className="text-emerald-600 font-semibold">P: {summary.present}</span>
                      <span className="text-red-500 font-semibold">A: {summary.absent}</span>
                      <span className="text-purple-500 font-semibold">WO: {summary.weekOff}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 bg-slate-50/60">
        <div className="text-sm text-slate-500">
          Showing {(currentPage-1)*ITEMS_PER_PAGE+1}–{Math.min(currentPage*ITEMS_PER_PAGE, allEmployees.length)} of {allEmployees.length} employees
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage===1} className="w-8 h-8 p-0 rounded-lg">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i+1).map(p => (
            <Button key={p} size="sm" variant={currentPage===p ? 'default' : 'outline'}
              className={`w-8 h-8 p-0 rounded-lg text-xs ${currentPage===p ? 'bg-teal-500 border-teal-500 hover:bg-teal-600' : ''}`}
              onClick={() => setCurrentPage(p)}>{p}</Button>
          ))}
          <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage===totalPages} className="w-8 h-8 p-0 rounded-lg">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
