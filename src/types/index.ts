// Project Types
export interface Project {
  id: string;
  name: string;
  code: string;
  client: string;
  status: 'planning' | 'design' | 'execution' | 'finishing' | 'completed';
  budget: number;
  actualCost: number;
  revenue: number;
  progress: number;
  startDate: string;
  endDate: string;
  stages: ProjectStage[];
  boq: BoQItem[];
}

export interface ProjectStage {
  id: string;
  name: string;
  progress: number;
  startDate: string;
  endDate: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface BoQItem {
  id: string;
  description: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  actualCost: number;
}

// Partner Types
export interface Partner {
  id: string;
  name: string;
  email: string;
  phone: string;
  ownershipPercentage: number;
  joinDate: string;
  investmentAmount: number;
  currentBalance: number;
  totalDividends: number;
}

export interface DividendDistribution {
  id: string;
  period: string;
  totalProfit: number;
  date: string;
  distributions: {
    partnerId: string;
    partnerName: string;
    percentage: number;
    amount: number;
    status: 'pending' | 'paid';
  }[];
}

// Financial Types
export interface Transaction {
  id: string;
  date: string;
  type: 'revenue' | 'expense' | 'dividend' | 'investment';
  description: string;
  amount: number;
  projectId?: string;
  partnerId?: string;
  category: string;
  status: 'pending' | 'completed';
}

export interface FinancialReport {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  cashFlow: number;
  assets: number;
  liabilities: number;
}

// Supplier & Inventory Types
export interface Supplier {
  id: string;
  name: string;
  category: string;
  rating: number;
  totalOrders: number;
  totalValue: number;
  phone: string;
  email: string;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  projectId: string;
  date: string;
  items: {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  totalAmount: number;
  status: 'draft' | 'approved' | 'received' | 'invoiced';
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  quantity: number;
  unitCost: number;
  location: string;
  reorderLevel: number;
}

// HR Types
export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  salary: number;
  joinDate: string;
  status: 'active' | 'inactive';
  phone: string;
  email: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  hoursWorked: number;
  projectId?: string;
}

// Equipment Types
export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: 'available' | 'in-use' | 'maintenance';
  location: string;
  projectId?: string;
  purchaseDate: string;
  purchaseValue: number;
  currentValue: number;
  lastMaintenanceDate: string;
}

// Dashboard Types
export interface DashboardMetrics {
  activeProjects: number;
  totalRevenue: number;
  totalProfit: number;
  cashFlow: number;
  projectsCompleted: number;
  avgProjectProgress: number;
  partnersCount: number;
  employeesCount: number;
}

// Financial Transaction Type (alias for compatibility)
export type FinancialTransaction = Transaction;

// Bank Card Types
export interface BankCard {
  id: string;
  cardholderName: string;
  cardNumber: string;
  bankName: string;
  cardType: 'visa' | 'mastercard' | 'amex';
  balance: number;
  expiryDate: string;
  isActive: boolean;
  lastFourDigits: string;
  currency: string;
}

export interface Payment {
  id: string;
  cardId: string;
  amount: number;
  date: string;
  description: string;
  category: string;
  status: 'completed' | 'pending' | 'failed';
  type: 'expense' | 'refund';
}
