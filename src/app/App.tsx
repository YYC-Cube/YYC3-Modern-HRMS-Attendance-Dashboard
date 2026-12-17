import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HRMSSidebar, type Page } from './components/HRMSSidebar';
import { Dashboard } from './components/Dashboard';
import { DailyAttendance } from './components/DailyAttendance';
import { MonthlyAttendanceReport } from './components/MonthlyAttendanceReport';
import { AttendanceRegularization } from './components/AttendanceRegularization';
import { LeaveManagement } from './components/LeaveManagement';
import { Projects } from './components/Projects';
import { Invoicing } from './components/Invoicing';
import { Reports } from './components/Reports';
import { Payroll } from './components/Payroll';
import { Settings } from './components/Settings';
import { Employees } from './components/Employees';
import { EmployeeDetail } from './components/EmployeeDetail';
import { type Employee } from './data/employeeData';
import { AppDataProvider } from './context/AppDataContext';

function AppInner() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [payrollEmployee, setPayrollEmployee] = useState<Employee | null>(null);

  const handleNavigate = (page: Page) => {
    setActivePage(page);
    setSelectedEmployee(null);
    if (page !== 'payroll') setPayrollEmployee(null);
  };

  const handleViewEmployee = (emp: Employee) => setSelectedEmployee(emp);
  const handleBackFromEmployee = () => setSelectedEmployee(null);
  const handleViewPayslip = (emp: Employee) => {
    setPayrollEmployee(emp);
    setActivePage('payroll');
    setSelectedEmployee(null);
  };

  const renderPage = () => {
    if (selectedEmployee && (activePage === 'employees' || activePage === 'employee-roles')) {
      return (
        <EmployeeDetail
          employee={selectedEmployee}
          onBack={handleBackFromEmployee}
          onViewPayslip={handleViewPayslip}
        />
      );
    }
    switch (activePage) {
      case 'dashboard':                 return <Dashboard onNavigate={handleNavigate} />;
      case 'employees':
      case 'employee-roles':            return <Employees onViewEmployee={handleViewEmployee} />;
      case 'daily-attendance':          return <DailyAttendance />;
      case 'monthly-attendance':        return <MonthlyAttendanceReport />;
      case 'attendance-regularization': return <AttendanceRegularization />;
      case 'leave':                     return <LeaveManagement />;
      case 'projects':                  return <Projects />;
      case 'invoicing':                 return <Invoicing />;
      case 'reports':                   return <Reports />;
      case 'payroll':                   return <Payroll defaultEmployee={payrollEmployee} />;
      case 'settings':                  return <Settings />;
      default:                          return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  const pageKey = selectedEmployee ? `employee-${selectedEmployee.id}` : activePage;

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-teal-50/20 to-cyan-50/30 flex overflow-hidden">
      <HRMSSidebar activePage={activePage} onNavigate={handleNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={pageKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="min-h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppDataProvider>
      <AppInner />
    </AppDataProvider>
  );
}
