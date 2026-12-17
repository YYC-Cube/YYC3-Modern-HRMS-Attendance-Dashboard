export type EmpStatus = 'Active' | 'On Leave' | 'Inactive' | 'Probation';
export type EmpRole = 'Admin' | 'HR Manager' | 'Employee' | 'Manager' | 'Team Lead' | 'Director' | 'Intern';

export interface SalaryStructure {
  ctc: number;
  basic: number;
  hra: number;
  specialAllowance: number;
  transportAllowance: number;
  medicalAllowance: number;
  pf: number;       // employer contribution (deduction from company side)
  esi: number;
  tds: number;
  professionalTax: number;
  otherDeductions: number;
}

export interface AttendanceSummary {
  present: number;
  absent: number;
  late: number;
  leave: number;
  workingDays: number;
}

export interface LeaveBalance {
  casual: number;
  sick: number;
  earned: number;
}

export interface Employee {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  role: EmpRole;
  department: string;
  reportingTo: string;
  joinDate: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  address: string;
  city: string;
  state: string;
  panNo: string;
  aadharNo: string;
  bankName: string;
  accountNo: string;
  ifsc: string;
  status: EmpStatus;
  empType: 'Full Time' | 'Part Time' | 'Contract' | 'Intern';
  shift: string;
  site: string;
  avatar?: string;
  salary: SalaryStructure;
  attendanceSummary: AttendanceSummary;
  leaveBalance: LeaveBalance;
  skills: string[];
  emergencyContact: string;
  emergencyPhone: string;
}

export const employees: Employee[] = [
  {
    id: 'EMP001', code: 'PG001', name: 'Rohit Gupta', email: 'rohit.gupta@company.com', phone: '+91 98765 43210',
    designation: 'Finance Manager', role: 'Manager', department: 'FINANCE & ACCOUNTS', reportingTo: 'Vikram Rao',
    joinDate: '15 Mar 2020', dob: '12 Jun 1988', gender: 'Male', bloodGroup: 'B+',
    address: '42, Andheri West', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'ABCPG1234D', aadharNo: '****-****-4521', bankName: 'HDFC Bank', accountNo: '****5678', ifsc: 'HDFC0001234',
    status: 'Active', empType: 'Full Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 1200000, basic: 480000, hra: 240000, specialAllowance: 320000, transportAllowance: 24000, medicalAllowance: 15000, pf: 57600, esi: 0, tds: 120000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 22, absent: 1, late: 0, leave: 1, workingDays: 24 },
    leaveBalance: { casual: 6, sick: 8, earned: 12 },
    skills: ['Financial Planning', 'SAP FICO', 'Excel', 'Tally', 'GST'],
    emergencyContact: 'Sunita Gupta', emergencyPhone: '+91 98765 00001',
  },
  {
    id: 'EMP002', code: 'ACC011', name: 'Anilkumar Chatrkar', email: 'anil.chatrkar@company.com', phone: '+91 98765 43211',
    designation: 'HR Executive', role: 'HR Manager', department: 'HUMAN RESOURCES', reportingTo: 'Meera Singh',
    joinDate: '01 Jul 2021', dob: '05 Sep 1992', gender: 'Male', bloodGroup: 'O+',
    address: '12, Bandra East', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'BCDAK5678E', aadharNo: '****-****-7823', bankName: 'SBI', accountNo: '****2345', ifsc: 'SBIN0001567',
    status: 'Active', empType: 'Full Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 720000, basic: 288000, hra: 144000, specialAllowance: 192000, transportAllowance: 18000, medicalAllowance: 15000, pf: 34560, esi: 12960, tds: 36000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 21, absent: 0, late: 2, leave: 1, workingDays: 24 },
    leaveBalance: { casual: 4, sick: 10, earned: 8 },
    skills: ['Recruitment', 'Payroll Processing', 'Employee Relations', 'Onboarding'],
    emergencyContact: 'Sunita Chatrkar', emergencyPhone: '+91 98765 00002',
  },
  {
    id: 'EMP003', code: 'ESQ003', name: 'Sushil Kumar', email: 'sushil.kumar@company.com', phone: '+91 98765 43212',
    designation: 'HR Associate', role: 'Employee', department: 'HUMAN RESOURCES', reportingTo: 'Anilkumar Chatrkar',
    joinDate: '10 Jan 2023', dob: '20 Mar 1996', gender: 'Male', bloodGroup: 'A+',
    address: '7, Kurla West', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'CDESK9012F', aadharNo: '****-****-3312', bankName: 'Axis Bank', accountNo: '****9012', ifsc: 'UTIB0002234',
    status: 'Active', empType: 'Full Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 480000, basic: 192000, hra: 96000, specialAllowance: 128000, transportAllowance: 12000, medicalAllowance: 15000, pf: 23040, esi: 8640, tds: 0, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 19, absent: 2, late: 3, leave: 2, workingDays: 24 },
    leaveBalance: { casual: 8, sick: 9, earned: 5 },
    skills: ['MS Office', 'HRMS Software', 'Employee Engagement'],
    emergencyContact: 'Rama Kumar', emergencyPhone: '+91 98765 00003',
  },
  {
    id: 'EMP004', code: 'PPT004', name: 'Prem Prakash Patitak', email: 'prem.patitak@company.com', phone: '+91 98765 43213',
    designation: 'Senior Developer', role: 'Team Lead', department: 'IT DEPARTMENT', reportingTo: 'Arun Mehta',
    joinDate: '05 Feb 2019', dob: '15 Nov 1990', gender: 'Male', bloodGroup: 'AB+',
    address: '89, Powai', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'DEFPP3456G', aadharNo: '****-****-6634', bankName: 'ICICI Bank', accountNo: '****6789', ifsc: 'ICIC0003456',
    status: 'Active', empType: 'Full Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 1800000, basic: 720000, hra: 360000, specialAllowance: 480000, transportAllowance: 24000, medicalAllowance: 15000, pf: 86400, esi: 0, tds: 240000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 23, absent: 0, late: 1, leave: 0, workingDays: 24 },
    leaveBalance: { casual: 3, sick: 7, earned: 18 },
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    emergencyContact: 'Rina Patitak', emergencyPhone: '+91 98765 00004',
  },
  {
    id: 'EMP005', code: 'SG019', name: 'Sunidya Cshikarn', email: 'sunidya.cshikarn@company.com', phone: '+91 98765 43214',
    designation: 'General Manager', role: 'Director', department: 'MANAGEMENT', reportingTo: 'CEO',
    joinDate: '12 Apr 2016', dob: '08 Jan 1980', gender: 'Female', bloodGroup: 'O-',
    address: '3, Worli Sea Face', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'EFGSC7890H', aadharNo: '****-****-9945', bankName: 'Kotak Bank', accountNo: '****3456', ifsc: 'KKBK0001234',
    status: 'On Leave', empType: 'Full Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 3600000, basic: 1440000, hra: 720000, specialAllowance: 960000, transportAllowance: 36000, medicalAllowance: 30000, pf: 172800, esi: 0, tds: 480000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 18, absent: 1, late: 0, leave: 5, workingDays: 24 },
    leaveBalance: { casual: 10, sick: 10, earned: 21 },
    skills: ['Strategic Planning', 'P&L Management', 'Team Leadership', 'Business Development'],
    emergencyContact: 'Ramesh Cshikarn', emergencyPhone: '+91 98765 00005',
  },
  {
    id: 'EMP006', code: 'RV021', name: 'Ravi Verma', email: 'ravi.verma@company.com', phone: '+91 98765 43215',
    designation: 'Sales Executive', role: 'Employee', department: 'SALES', reportingTo: 'Vikram Rao',
    joinDate: '20 Aug 2022', dob: '14 Jul 1994', gender: 'Male', bloodGroup: 'B-',
    address: '55, Malad West', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'GHIRV2345I', aadharNo: '****-****-2211', bankName: 'SBI', accountNo: '****7890', ifsc: 'SBIN0002789',
    status: 'Active', empType: 'Full Time', shift: 'Morning', site: 'BRANCH OFFICE 1',
    salary: { ctc: 600000, basic: 240000, hra: 120000, specialAllowance: 160000, transportAllowance: 18000, medicalAllowance: 15000, pf: 28800, esi: 10800, tds: 0, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 20, absent: 2, late: 1, leave: 1, workingDays: 24 },
    leaveBalance: { casual: 7, sick: 9, earned: 6 },
    skills: ['Sales', 'CRM', 'Negotiation', 'Client Relations', 'MS Excel'],
    emergencyContact: 'Sunita Verma', emergencyPhone: '+91 98765 00006',
  },
  {
    id: 'EMP007', code: 'NK022', name: 'Neha Kumari', email: 'neha.kumari@company.com', phone: '+91 98765 43216',
    designation: 'Marketing Specialist', role: 'Employee', department: 'MARKETING', reportingTo: 'Sunidya Cshikarn',
    joinDate: '03 Mar 2022', dob: '22 Feb 1995', gender: 'Female', bloodGroup: 'A-',
    address: '28, Santacruz West', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'HIJNK6789J', aadharNo: '****-****-5532', bankName: 'HDFC Bank', accountNo: '****4567', ifsc: 'HDFC0005678',
    status: 'Active', empType: 'Contract', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 540000, basic: 216000, hra: 108000, specialAllowance: 144000, transportAllowance: 15000, medicalAllowance: 15000, pf: 0, esi: 0, tds: 0, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 22, absent: 0, late: 1, leave: 1, workingDays: 24 },
    leaveBalance: { casual: 5, sick: 6, earned: 7 },
    skills: ['Digital Marketing', 'SEO/SEM', 'Content Creation', 'Social Media', 'Analytics'],
    emergencyContact: 'Pradeep Kumari', emergencyPhone: '+91 98765 00007',
  },
  {
    id: 'EMP008', code: 'AM023', name: 'Arun Mehta', email: 'arun.mehta@company.com', phone: '+91 98765 43217',
    designation: 'IT Manager', role: 'Manager', department: 'IT DEPARTMENT', reportingTo: 'Sunidya Cshikarn',
    joinDate: '18 Jun 2018', dob: '30 Oct 1985', gender: 'Male', bloodGroup: 'O+',
    address: '14, Goregaon East', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'IJKAM0123K', aadharNo: '****-****-8843', bankName: 'ICICI Bank', accountNo: '****1234', ifsc: 'ICIC0007890',
    status: 'Active', empType: 'Full Time', shift: 'Evening', site: 'HEAD OFFICE',
    salary: { ctc: 2400000, basic: 960000, hra: 480000, specialAllowance: 640000, transportAllowance: 30000, medicalAllowance: 20000, pf: 115200, esi: 0, tds: 360000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 21, absent: 1, late: 0, leave: 2, workingDays: 24 },
    leaveBalance: { casual: 9, sick: 8, earned: 15 },
    skills: ['Project Management', 'Cloud Architecture', 'Agile', 'Python', 'System Design'],
    emergencyContact: 'Kavita Mehta', emergencyPhone: '+91 98765 00008',
  },
  {
    id: 'EMP009', code: 'PS024', name: 'Priya Sharma', email: 'priya.sharma@company.com', phone: '+91 98765 43218',
    designation: 'Accounts Executive', role: 'Employee', department: 'FINANCE & ACCOUNTS', reportingTo: 'Rohit Gupta',
    joinDate: '15 Nov 2022', dob: '05 Apr 1997', gender: 'Female', bloodGroup: 'B+',
    address: '66, Borivali East', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'JKLPS4567L', aadharNo: '****-****-1154', bankName: 'Axis Bank', accountNo: '****8901', ifsc: 'UTIB0003456',
    status: 'Active', empType: 'Part Time', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 360000, basic: 144000, hra: 72000, specialAllowance: 96000, transportAllowance: 12000, medicalAllowance: 15000, pf: 17280, esi: 6480, tds: 0, professionalTax: 1200, otherDeductions: 0 },
    attendanceSummary: { present: 17, absent: 3, late: 4, leave: 2, workingDays: 24 },
    leaveBalance: { casual: 4, sick: 5, earned: 3 },
    skills: ['Tally', 'GST Filing', 'Accounts Payable', 'Bank Reconciliation'],
    emergencyContact: 'Rakesh Sharma', emergencyPhone: '+91 98765 00009',
  },
  {
    id: 'EMP010', code: 'KJ025', name: 'Kiran Joshi', email: 'kiran.joshi@company.com', phone: '+91 98765 43219',
    designation: 'Operations Head', role: 'Manager', department: 'OPERATIONS', reportingTo: 'Sunidya Cshikarn',
    joinDate: '10 Oct 2019', dob: '18 Dec 1987', gender: 'Female', bloodGroup: 'AB-',
    address: '33, Thane West', city: 'Thane', state: 'Maharashtra',
    panNo: 'KLMKJ8901M', aadharNo: '****-****-6665', bankName: 'Kotak Bank', accountNo: '****2345', ifsc: 'KKBK0005678',
    status: 'Active', empType: 'Full Time', shift: 'General', site: 'BRANCH OFFICE 2',
    salary: { ctc: 1440000, basic: 576000, hra: 288000, specialAllowance: 384000, transportAllowance: 24000, medicalAllowance: 15000, pf: 69120, esi: 0, tds: 144000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 20, absent: 2, late: 0, leave: 2, workingDays: 24 },
    leaveBalance: { casual: 8, sick: 10, earned: 14 },
    skills: ['Operations Management', 'Supply Chain', 'Vendor Management', 'Process Optimization'],
    emergencyContact: 'Sunil Joshi', emergencyPhone: '+91 98765 00010',
  },
  {
    id: 'EMP011', code: 'VR026', name: 'Vikram Rao', email: 'vikram.rao@company.com', phone: '+91 98765 43220',
    designation: 'Sales Director', role: 'Director', department: 'SALES', reportingTo: 'CEO',
    joinDate: '01 Jan 2017', dob: '25 Mar 1982', gender: 'Male', bloodGroup: 'O+',
    address: '9, Marine Drive', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'LMNVR2345N', aadharNo: '****-****-9976', bankName: 'HDFC Bank', accountNo: '****3456', ifsc: 'HDFC0009012',
    status: 'Active', empType: 'Full Time', shift: 'Night', site: 'HEAD OFFICE',
    salary: { ctc: 3000000, basic: 1200000, hra: 600000, specialAllowance: 800000, transportAllowance: 36000, medicalAllowance: 30000, pf: 144000, esi: 0, tds: 400000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 22, absent: 0, late: 0, leave: 2, workingDays: 24 },
    leaveBalance: { casual: 12, sick: 10, earned: 21 },
    skills: ['Sales Strategy', 'Team Management', 'Business Development', 'Key Account Management'],
    emergencyContact: 'Shobha Rao', emergencyPhone: '+91 98765 00011',
  },
  {
    id: 'EMP012', code: 'MS027', name: 'Meera Singh', email: 'meera.singh@company.com', phone: '+91 98765 43221',
    designation: 'HR Manager', role: 'HR Manager', department: 'HUMAN RESOURCES', reportingTo: 'Sunidya Cshikarn',
    joinDate: '14 Sep 2020', dob: '11 Aug 1991', gender: 'Female', bloodGroup: 'A+',
    address: '22, Juhu', city: 'Mumbai', state: 'Maharashtra',
    panNo: 'MNOMS6789O', aadharNo: '****-****-3387', bankName: 'SBI', accountNo: '****4567', ifsc: 'SBIN0006789',
    status: 'Active', empType: 'Intern', shift: 'General', site: 'HEAD OFFICE',
    salary: { ctc: 900000, basic: 360000, hra: 180000, specialAllowance: 240000, transportAllowance: 20000, medicalAllowance: 15000, pf: 43200, esi: 0, tds: 60000, professionalTax: 2400, otherDeductions: 0 },
    attendanceSummary: { present: 23, absent: 0, late: 0, leave: 1, workingDays: 24 },
    leaveBalance: { casual: 11, sick: 10, earned: 16 },
    skills: ['HR Strategy', 'Talent Acquisition', 'Performance Management', 'Training & Development', 'Labor Law'],
    emergencyContact: 'Deepak Singh', emergencyPhone: '+91 98765 00012',
  },
];

export const roles: { role: EmpRole; description: string; permissions: string[]; count: number; color: string }[] = [
  {
    role: 'Admin',
    description: 'Full system access — can manage all modules, users, and settings',
    permissions: ['View All', 'Edit All', 'Delete All', 'Manage Users', 'Manage Roles', 'System Settings', 'Export Data'],
    count: employees.filter(e => e.role === 'Admin').length,
    color: 'from-rose-500 to-pink-600',
  },
  {
    role: 'Director',
    description: 'Strategic oversight — full read access across all modules, approval authority',
    permissions: ['View All', 'Approve Leave', 'Approve Payroll', 'View Reports', 'Manage Employees'],
    count: employees.filter(e => e.role === 'Director').length,
    color: 'from-violet-500 to-purple-600',
  },
  {
    role: 'HR Manager',
    description: 'Manages HR operations — employee records, leave, attendance, payroll processing',
    permissions: ['Manage Employees', 'Manage Leave', 'Process Payroll', 'View Attendance', 'View Reports'],
    count: employees.filter(e => e.role === 'HR Manager').length,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    role: 'Manager',
    description: 'Department head — manages team attendance, approves leave for direct reports',
    permissions: ['View Team', 'Approve Leave', 'View Attendance', 'View Team Salary'],
    count: employees.filter(e => e.role === 'Manager').length,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    role: 'Team Lead',
    description: 'Technical lead — views team data, marks attendance, basic reporting',
    permissions: ['View Team', 'Mark Attendance', 'View Reports'],
    count: employees.filter(e => e.role === 'Team Lead').length,
    color: 'from-amber-500 to-orange-500',
  },
  {
    role: 'Employee',
    description: 'Standard access — view own profile, apply leave, view payslip',
    permissions: ['View Own Profile', 'Apply Leave', 'View Own Payslip', 'View Own Attendance'],
    count: employees.filter(e => e.role === 'Employee').length,
    color: 'from-emerald-500 to-green-600',
  },
  {
    role: 'Intern',
    description: 'Limited access — view own attendance and profile only',
    permissions: ['View Own Profile', 'View Own Attendance'],
    count: employees.filter(e => e.role === 'Intern').length,
    color: 'from-slate-400 to-gray-500',
  },
];
