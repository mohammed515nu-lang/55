import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { localDB } from '../lib/supabase';
import { Project, Partner, FinancialTransaction, Supplier, Employee, Equipment, BankCard } from '../types';
import toast from 'react-hot-toast';

interface AppContextType {
  projects: Project[];
  partners: Partner[];
  transactions: FinancialTransaction[];
  suppliers: Supplier[];
  employees: Employee[];
  equipment: Equipment[];
  bankCards: BankCard[];
  
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  addPartner: (partner: Omit<Partner, 'id'>) => void;
  updatePartner: (id: string, partner: Partial<Partner>) => void;
  deletePartner: (id: string) => void;
  
  addTransaction: (transaction: Omit<FinancialTransaction, 'id'>) => void;
  
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  updateSupplier: (id: string, supplier: Partial<Supplier>) => void;
  
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  
  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
  updateEquipment: (id: string, equipment: Partial<Equipment>) => void;
  
  addBankCard: (card: Omit<BankCard, 'id'>) => void;
  updateBankCard: (id: string, card: Partial<BankCard>) => void;
  deleteBankCard: (id: string) => void;
  
  resetDatabase: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [bankCards, setBankCards] = useState<BankCard[]>([]);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const loadedProjects = localDB.get('projects');
    const loadedPartners = localDB.get('partners');
    const loadedTransactions = localDB.get('transactions');
    const loadedSuppliers = localDB.get('suppliers');
    const loadedEmployees = localDB.get('employees');
    const loadedEquipment = localDB.get('equipment');
    const loadedBankCards = localDB.get('bankCards');

    if (loadedProjects) setProjects(loadedProjects);
    if (loadedPartners) setPartners(loadedPartners);
    if (loadedTransactions) setTransactions(loadedTransactions);
    if (loadedSuppliers) setSuppliers(loadedSuppliers);
    if (loadedEmployees) setEmployees(loadedEmployees);
    if (loadedEquipment) setEquipment(loadedEquipment);
    if (loadedBankCards) setBankCards(loadedBankCards);
  }, []);

  // حفظ البيانات في localStorage عند تغييرها
  useEffect(() => {
    localDB.set('projects', projects);
  }, [projects]);

  useEffect(() => {
    localDB.set('partners', partners);
  }, [partners]);

  useEffect(() => {
    localDB.set('transactions', transactions);
  }, [transactions]);

  useEffect(() => {
    localDB.set('suppliers', suppliers);
  }, [suppliers]);

  useEffect(() => {
    localDB.set('employees', employees);
  }, [employees]);

  useEffect(() => {
    localDB.set('equipment', equipment);
  }, [equipment]);

  useEffect(() => {
    localDB.set('bankCards', bankCards);
  }, [bankCards]);

  // دوال إدارة المشاريع
  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = { ...project, id: Date.now().toString() };
    setProjects([...projects, newProject]);
    toast.success('تم إضافة المشروع بنجاح');
  };

  const updateProject = (id: string, updatedData: Partial<Project>) => {
    setProjects(projects.map(p => p.id === id ? { ...p, ...updatedData } : p));
    toast.success('تم تحديث المشروع بنجاح');
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    toast.success('تم حذف المشروع بنجاح');
  };

  // دوال إدارة الشركاء
  const addPartner = (partner: Omit<Partner, 'id'>) => {
    const newPartner = { ...partner, id: Date.now().toString() };
    setPartners([...partners, newPartner]);
    toast.success('تم إضافة الشريك بنجاح');
  };

  const updatePartner = (id: string, updatedData: Partial<Partner>) => {
    setPartners(partners.map(p => p.id === id ? { ...p, ...updatedData } : p));
    toast.success('تم تحديث بيانات الشريك بنجاح');
  };

  const deletePartner = (id: string) => {
    setPartners(partners.filter(p => p.id !== id));
    toast.success('تم حذف الشريك بنجاح');
  };

  // دوال إدارة المعاملات المالية
  const addTransaction = (transaction: Omit<FinancialTransaction, 'id'>) => {
    const newTransaction = { ...transaction, id: Date.now().toString() };
    setTransactions([...transactions, newTransaction]);
    toast.success('تم إضافة المعاملة المالية بنجاح');
  };

  // دوال إدارة الموردين
  const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
    const newSupplier = { ...supplier, id: Date.now().toString() };
    setSuppliers([...suppliers, newSupplier]);
    toast.success('تم إضافة المورد بنجاح');
  };

  const updateSupplier = (id: string, updatedData: Partial<Supplier>) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...s, ...updatedData } : s));
    toast.success('تم تحديث بيانات المورد بنجاح');
  };

  // دوال إدارة الموظفين
  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee = { ...employee, id: Date.now().toString() };
    setEmployees([...employees, newEmployee]);
    toast.success('تم إضافة الموظف بنجاح');
  };

  const updateEmployee = (id: string, updatedData: Partial<Employee>) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, ...updatedData } : e));
    toast.success('تم تحديث بيانات الموظف بنجاح');
  };

  // دوال إدارة المعدات
  const addEquipment = (equipmentItem: Omit<Equipment, 'id'>) => {
    const newEquipment = { ...equipmentItem, id: Date.now().toString() };
    setEquipment([...equipment, newEquipment]);
    toast.success('تم إضافة المعدة بنجاح');
  };

  const updateEquipment = (id: string, updatedData: Partial<Equipment>) => {
    setEquipment(equipment.map(e => e.id === id ? { ...e, ...updatedData } : e));
    toast.success('تم تحديث بيانات المعدة بنجاح');
  };

  // دوال إدارة البطاقات البنكية
  const addBankCard = (card: Omit<BankCard, 'id'>) => {
    const newCard = { ...card, id: Date.now().toString() };
    setBankCards([...bankCards, newCard]);
    toast.success('تم إضافة البطاقة البنكية بنجاح');
  };

  const updateBankCard = (id: string, updatedData: Partial<BankCard>) => {
    setBankCards(bankCards.map(c => c.id === id ? { ...c, ...updatedData } : c));
    toast.success('تم تحديث البطاقة بنجاح');
  };

  const deleteBankCard = (id: string) => {
    setBankCards(bankCards.filter(c => c.id !== id));
    toast.success('تم حذف البطاقة بنجاح');
  };

  // إعادة تعيين قاعدة البيانات
  const resetDatabase = () => {
    localDB.clear();
    setProjects([]);
    setPartners([]);
    setTransactions([]);
    setSuppliers([]);
    setEmployees([]);
    setEquipment([]);
    setBankCards([]);
    toast.success('تم مسح جميع البيانات بنجاح');
  };

  const value = {
    projects,
    partners,
    transactions,
    suppliers,
    employees,
    equipment,
    bankCards,
    addProject,
    updateProject,
    deleteProject,
    addPartner,
    updatePartner,
    deletePartner,
    addTransaction,
    addSupplier,
    updateSupplier,
    addEmployee,
    updateEmployee,
    addEquipment,
    updateEquipment,
    addBankCard,
    updateBankCard,
    deleteBankCard,
    resetDatabase,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
