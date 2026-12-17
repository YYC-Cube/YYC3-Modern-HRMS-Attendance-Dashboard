import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  employees as initialEmployees,
  roles as initialRoles,
  type Employee,
  type EmpRole,
} from '../data/employeeData';

interface RoleData {
  role: EmpRole;
  description: string;
  permissions: string[];
  count: number;
  color: string;
}

interface Ctx {
  employees: Employee[];
  roles: RoleData[];
  addEmployee: (emp: Employee) => void;
  updateEmployee: (emp: Employee) => void;
  updateRole: (role: EmpRole, updates: Partial<Pick<RoleData, 'description' | 'permissions'>>) => void;
}

const AppDataContext = createContext<Ctx | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [roles, setRoles] = useState<RoleData[]>(initialRoles as RoleData[]);

  const addEmployee = (emp: Employee) => setEmployees(p => [...p, emp]);
  const updateEmployee = (updated: Employee) =>
    setEmployees(p => p.map(e => e.id === updated.id ? updated : e));
  const updateRole = (role: EmpRole, updates: Partial<Pick<RoleData, 'description' | 'permissions'>>) =>
    setRoles(p => p.map(r => r.role === role ? { ...r, ...updates } : r));

  const syncedRoles = roles.map(r => ({
    ...r,
    count: employees.filter(e => e.role === r.role).length,
  }));

  return (
    <AppDataContext.Provider value={{ employees, roles: syncedRoles, addEmployee, updateEmployee, updateRole }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be inside AppDataProvider');
  return ctx;
}
