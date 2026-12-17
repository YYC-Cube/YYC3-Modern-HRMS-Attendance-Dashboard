import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, Users, Clock, UserCheck,
  Settings, Wallet, FileText, ChevronDown,
  Building2, FolderKanban, Receipt, TrendingUp, Calendar,
  LogOut, Bell, Search, Shield, UserCog
} from 'lucide-react';

export type Page =
  | 'dashboard'
  | 'employees'
  | 'employee-roles'
  | 'daily-attendance'
  | 'monthly-attendance'
  | 'attendance-regularization'
  | 'leave'
  | 'projects'
  | 'invoicing'
  | 'reports'
  | 'payroll'
  | 'settings';

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

interface NavItem {
  icon: React.ReactNode;
  label: string;
  page?: Page;
  children?: { icon: React.ReactNode; label: string; page: Page }[];
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard className="w-4 h-4" />, label: 'Dashboard', page: 'dashboard' },
  {
    icon: <UserCog className="w-4 h-4" />, label: 'Employees',
    children: [
      { icon: <Users className="w-4 h-4" />, label: 'Employee Directory', page: 'employees' },
      { icon: <Shield className="w-4 h-4" />, label: 'Roles & Permissions', page: 'employee-roles' },
    ]
  },
  {
    icon: <Users className="w-4 h-4" />, label: 'Attendance',
    children: [
      { icon: <Clock className="w-4 h-4" />, label: 'Daily Attendance', page: 'daily-attendance' },
      { icon: <Calendar className="w-4 h-4" />, label: 'Monthly Report', page: 'monthly-attendance' },
      { icon: <UserCheck className="w-4 h-4" />, label: 'Regularization', page: 'attendance-regularization' },
    ]
  },
  { icon: <FileText className="w-4 h-4" />, label: 'Leave', page: 'leave' },
  { icon: <Wallet className="w-4 h-4" />, label: 'Payroll', page: 'payroll' },
  { icon: <FolderKanban className="w-4 h-4" />, label: 'Projects', page: 'projects' },
  { icon: <Receipt className="w-4 h-4" />, label: 'Invoicing', page: 'invoicing' },
  { icon: <TrendingUp className="w-4 h-4" />, label: 'Reports', page: 'reports' },
  { icon: <Settings className="w-4 h-4" />, label: 'Settings', page: 'settings' },
];

export function HRMSSidebar({ activePage, onNavigate }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(['Employees', 'Attendance']);

  const toggleExpanded = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
    );
  };

  const isChildActive = (item: NavItem) =>
    item.children?.some(c => c.page === activePage) ?? false;

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 h-full flex flex-col shadow-2xl border-r border-slate-700/50">
      {/* Header */}
      <div className="p-5 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">HRMS Pro</h1>
            <p className="text-xs text-slate-400">HR Management Suite</p>
          </div>
        </div>
        <div className="mt-4 relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            placeholder="Quick search..."
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30 transition-all"
          />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isExpanded = expandedItems.includes(item.label);
          const isActive = item.page === activePage || isChildActive(item);

          if (item.children) {
            return (
              <div key={item.label}>
                <motion.button
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleExpanded(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'text-slate-400 hover:bg-slate-700/60 hover:text-slate-200'
                  }`}
                >
                  <span className={isActive ? 'text-teal-400' : ''}>{item.icon}</span>
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden ml-3 mt-0.5 pl-4 border-l border-slate-700"
                    >
                      {item.children.map((child) => (
                        <motion.button
                          key={child.page}
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onNavigate(child.page)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 my-0.5 ${
                            activePage === child.page
                              ? 'bg-teal-500/20 text-teal-300'
                              : 'text-slate-500 hover:bg-slate-700/40 hover:text-slate-300'
                          }`}
                        >
                          <span className={activePage === child.page ? 'text-teal-400' : ''}>{child.icon}</span>
                          <span className="font-medium">{child.label}</span>
                          {activePage === child.page && <div className="ml-auto w-1.5 h-1.5 bg-teal-400 rounded-full" />}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          return (
            <motion.button
              key={item.page}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => item.page && onNavigate(item.page)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                isActive
                  ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-700/60 hover:text-slate-200'
              }`}
            >
              <span className={isActive ? 'text-teal-400' : ''}>{item.icon}</span>
              <span className="flex-1 text-left font-medium">{item.label}</span>
              {isActive && <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50 space-y-2">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-700/40 transition-colors cursor-pointer group">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white text-xs font-bold">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-300 truncate">Admin User</p>
            <p className="text-xs text-slate-500 truncate">admin@company.com</p>
          </div>
          <Bell className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-colors" />
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 transition-all text-sm">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
