import {
  Project,
  Partner,
  Transaction,
  Supplier,
  Employee,
  Equipment,
  DividendDistribution,
  InventoryItem,
  DashboardMetrics,
} from '../types';

export const mockProjects: Project[] = [
  {
    id: 'P001',
    name: 'برج الزهراء السكني',
    code: 'PRJ-2024-001',
    client: 'شركة العقارات المتحدة',
    status: 'execution',
    budget: 15000000,
    actualCost: 8500000,
    revenue: 9000000,
    progress: 65,
    startDate: '2024-01-15',
    endDate: '2025-01-15',
    stages: [
      { id: 'S1', name: 'التصميم', progress: 100, startDate: '2024-01-15', endDate: '2024-03-15', status: 'completed' },
      { id: 'S2', name: 'الأعمال الإنشائية', progress: 85, startDate: '2024-03-16', endDate: '2024-09-30', status: 'in-progress' },
      { id: 'S3', name: 'التشطيبات', progress: 30, startDate: '2024-10-01', endDate: '2024-12-15', status: 'in-progress' },
      { id: 'S4', name: 'التسليم', progress: 0, startDate: '2024-12-16', endDate: '2025-01-15', status: 'pending' },
    ],
    boq: [
      { id: 'B1', description: 'أعمال الحفر والأساسات', unit: 'م³', quantity: 5000, unitPrice: 250, totalPrice: 1250000, actualCost: 1200000 },
      { id: 'B2', description: 'الخرسانة المسلحة', unit: 'م³', quantity: 8000, unitPrice: 800, totalPrice: 6400000, actualCost: 5200000 },
      { id: 'B3', description: 'أعمال البناء', unit: 'م²', quantity: 12000, unitPrice: 150, totalPrice: 1800000, actualCost: 950000 },
      { id: 'B4', description: 'التشطيبات الداخلية', unit: 'م²', quantity: 10000, unitPrice: 300, totalPrice: 3000000, actualCost: 850000 },
      { id: 'B5', description: 'الأعمال الكهربائية', unit: 'نقطة', quantity: 2500, unitPrice: 220, totalPrice: 550000, actualCost: 300000 },
    ],
  },
  {
    id: 'P002',
    name: 'مجمع النخيل التجاري',
    code: 'PRJ-2024-002',
    client: 'مجموعة الاستثمار الخليجية',
    status: 'design',
    budget: 25000000,
    actualCost: 2800000,
    revenue: 3500000,
    progress: 25,
    startDate: '2024-06-01',
    endDate: '2025-12-31',
    stages: [
      { id: 'S1', name: 'التصميم', progress: 70, startDate: '2024-06-01', endDate: '2024-09-30', status: 'in-progress' },
      { id: 'S2', name: 'الأعمال الإنشائية', progress: 0, startDate: '2024-10-01', endDate: '2025-06-30', status: 'pending' },
      { id: 'S3', name: 'التشطيبات', progress: 0, startDate: '2025-07-01', endDate: '2025-11-30', status: 'pending' },
      { id: 'S4', name: 'التسليم', progress: 0, startDate: '2025-12-01', endDate: '2025-12-31', status: 'pending' },
    ],
    boq: [
      { id: 'B1', description: 'أعمال الحفر', unit: 'م³', quantity: 7000, unitPrice: 280, totalPrice: 1960000, actualCost: 850000 },
      { id: 'B2', description: 'الخرسانة المسلحة', unit: 'م³', quantity: 15000, unitPrice: 850, totalPrice: 12750000, actualCost: 1950000 },
    ],
  },
  {
    id: 'P003',
    name: 'فيلا الربيع',
    code: 'PRJ-2024-003',
    client: 'السيد أحمد الخالدي',
    status: 'finishing',
    budget: 3500000,
    actualCost: 3200000,
    revenue: 3300000,
    progress: 90,
    startDate: '2023-10-01',
    endDate: '2024-08-31',
    stages: [
      { id: 'S1', name: 'التصميم', progress: 100, startDate: '2023-10-01', endDate: '2023-11-30', status: 'completed' },
      { id: 'S2', name: 'الأعمال الإنشائية', progress: 100, startDate: '2023-12-01', endDate: '2024-04-30', status: 'completed' },
      { id: 'S3', name: 'التشطيبات', progress: 95, startDate: '2024-05-01', endDate: '2024-08-15', status: 'in-progress' },
      { id: 'S4', name: 'التسليم', progress: 50, startDate: '2024-08-16', endDate: '2024-08-31', status: 'in-progress' },
    ],
    boq: [
      { id: 'B1', description: 'أعمال الأساسات', unit: 'م³', quantity: 400, unitPrice: 300, totalPrice: 120000, actualCost: 115000 },
      { id: 'B2', description: 'الخرسانة المسلحة', unit: 'م³', quantity: 800, unitPrice: 850, totalPrice: 680000, actualCost: 650000 },
      { id: 'B3', description: 'التشطيبات الفاخرة', unit: 'م²', quantity: 1200, unitPrice: 500, totalPrice: 600000, actualCost: 580000 },
    ],
  },
];

export const mockPartners: Partner[] = [
  {
    id: 'PT001',
    name: 'المهندس محمد العمري',
    email: 'mohammed.alamri@company.sa',
    phone: '+966501234567',
    ownershipPercentage: 40,
    joinDate: '2020-01-01',
    investmentAmount: 8000000,
    currentBalance: 450000,
    totalDividends: 3200000,
  },
  {
    id: 'PT002',
    name: 'المهندس خالد السعيد',
    email: 'khaled.alsaeed@company.sa',
    phone: '+966502345678',
    ownershipPercentage: 35,
    joinDate: '2020-01-01',
    investmentAmount: 7000000,
    currentBalance: 280000,
    totalDividends: 2800000,
  },
  {
    id: 'PT003',
    name: 'المهندسة سارة الشمري',
    email: 'sarah.alshammari@company.sa',
    phone: '+966503456789',
    ownershipPercentage: 20,
    joinDate: '2022-06-15',
    investmentAmount: 4000000,
    currentBalance: 150000,
    totalDividends: 800000,
  },
  {
    id: 'PT004',
    name: 'الدكتور عبدالله النجار',
    email: 'abdullah.alnajjar@company.sa',
    phone: '+966504567890',
    ownershipPercentage: 5,
    joinDate: '2023-09-01',
    investmentAmount: 1000000,
    currentBalance: 85000,
    totalDividends: 150000,
  },
];

export const mockDividends: DividendDistribution[] = [
  {
    id: 'DIV001',
    period: 'الربع الثالث 2024',
    totalProfit: 2500000,
    date: '2024-10-01',
    distributions: [
      { partnerId: 'PT001', partnerName: 'المهندس محمد العمري', percentage: 40, amount: 1000000, status: 'paid' },
      { partnerId: 'PT002', partnerName: 'المهندس خالد السعيد', percentage: 35, amount: 875000, status: 'paid' },
      { partnerId: 'PT003', partnerName: 'المهندسة سارة الشمري', percentage: 20, amount: 500000, status: 'paid' },
      { partnerId: 'PT004', partnerName: 'الدكتور عبدالله النجار', percentage: 5, amount: 125000, status: 'paid' },
    ],
  },
  {
    id: 'DIV002',
    period: 'الربع الرابع 2024',
    totalProfit: 1800000,
    date: '2024-12-31',
    distributions: [
      { partnerId: 'PT001', partnerName: 'المهندس محمد العمري', percentage: 40, amount: 720000, status: 'pending' },
      { partnerId: 'PT002', partnerName: 'المهندس خالد السعيد', percentage: 35, amount: 630000, status: 'pending' },
      { partnerId: 'PT003', partnerName: 'المهندسة سارة الشمري', percentage: 20, amount: 360000, status: 'pending' },
      { partnerId: 'PT004', partnerName: 'الدكتور عبدالله النجار', percentage: 5, amount: 90000, status: 'pending' },
    ],
  },
];

export const mockTransactions: Transaction[] = [
  { id: 'T001', date: '2024-11-01', type: 'revenue', description: 'فاتورة مرحلية - برج الزهراء', amount: 2500000, projectId: 'P001', category: 'إيرادات المشاريع', status: 'completed' },
  { id: 'T002', date: '2024-11-05', type: 'expense', description: 'شراء مواد بناء', amount: 850000, projectId: 'P001', category: 'مواد مباشرة', status: 'completed' },
  { id: 'T003', date: '2024-11-10', type: 'expense', description: 'رواتب العمالة - نوفمبر', amount: 420000, category: 'رواتب وأجور', status: 'completed' },
  { id: 'T004', date: '2024-11-15', type: 'revenue', description: 'دفعة مقدمة - مجمع النخيل', amount: 3500000, projectId: 'P002', category: 'إيرادات المشاريع', status: 'completed' },
  { id: 'T005', date: '2024-11-20', type: 'dividend', description: 'توزيع أرباح - الربع الثالث', amount: 1000000, partnerId: 'PT001', category: 'توزيعات الأرباح', status: 'completed' },
  { id: 'T006', date: '2024-11-22', type: 'expense', description: 'صيانة المعدات', amount: 85000, category: 'مصروفات غير مباشرة', status: 'completed' },
  { id: 'T007', date: '2024-11-25', type: 'revenue', description: 'دفعة نهائية - فيلا الربيع', amount: 500000, projectId: 'P003', category: 'إيرادات المشاريع', status: 'completed' },
  { id: 'T008', date: '2024-11-28', type: 'expense', description: 'مقاول باطن - أعمال كهربائية', amount: 320000, projectId: 'P001', category: 'مقاولي باطن', status: 'pending' },
];

export const mockSuppliers: Supplier[] = [
  { id: 'S001', name: 'شركة الإسمنت العربية', category: 'مواد بناء', rating: 4.8, totalOrders: 45, totalValue: 8500000, phone: '+966112345678', email: 'sales@cement.sa' },
  { id: 'S002', name: 'مصنع الحديد المتحد', category: 'حديد تسليح', rating: 4.5, totalOrders: 38, totalValue: 12000000, phone: '+966113456789', email: 'info@steel.sa' },
  { id: 'S003', name: 'شركة الخليج للمعدات', category: 'معدات ثقيلة', rating: 4.9, totalOrders: 12, totalValue: 3200000, phone: '+966114567890', email: 'equipment@gulf.sa' },
  { id: 'S004', name: 'مؤسسة البناء الحديث', category: 'مواد تشطيب', rating: 4.3, totalOrders: 28, totalValue: 4500000, phone: '+966115678901', email: 'modern@building.sa' },
  { id: 'S005', name: 'شركة الكهرباء المتقدمة', category: 'أعمال كهربائية', rating: 4.7, totalOrders: 22, totalValue: 2800000, phone: '+966116789012', email: 'electric@advanced.sa' },
];

export const mockEmployees: Employee[] = [
  { id: 'E001', name: 'أحمد محمود', position: 'مدير مشاريع', department: 'إدارة المشاريع', salary: 25000, joinDate: '2020-03-15', status: 'active', phone: '+966551234567', email: 'ahmed.mahmoud@company.sa' },
  { id: 'E002', name: 'فاطمة علي', position: 'محاسب رئيسي', department: 'المالية', salary: 18000, joinDate: '2021-01-10', status: 'active', phone: '+966552345678', email: 'fatima.ali@company.sa' },
  { id: 'E003', name: 'محمد حسن', position: 'مهندس مدني', department: 'الهندسة', salary: 22000, joinDate: '2019-08-20', status: 'active', phone: '+966553456789', email: 'mohammed.hassan@company.sa' },
  { id: 'E004', name: 'نورة السالم', position: 'مدير موارد بشرية', department: 'الموارد البشرية', salary: 20000, joinDate: '2020-11-05', status: 'active', phone: '+966554567890', email: 'noura.alsalim@company.sa' },
  { id: 'E005', name: 'خالد أحمد', position: 'مشرف موقع', department: 'العمليات', salary: 15000, joinDate: '2022-02-14', status: 'active', phone: '+966555678901', email: 'khaled.ahmed@company.sa' },
  { id: 'E006', name: 'ريم عبدالله', position: 'مهندس معماري', department: 'الهندسة', salary: 21000, joinDate: '2021-06-01', status: 'active', phone: '+966556789012', email: 'reem.abdullah@company.sa' },
];

export const mockEquipment: Equipment[] = [
  { id: 'EQ001', name: 'حفار هيدروليكي 320', type: 'معدات حفر', status: 'in-use', location: 'موقع برج الزهراء', projectId: 'P001', purchaseDate: '2022-01-15', purchaseValue: 850000, currentValue: 680000, lastMaintenanceDate: '2024-10-15' },
  { id: 'EQ002', name: 'خلاطة خرسانة متنقلة', type: 'معدات خرسانة', status: 'available', location: 'المستودع الرئيسي', purchaseDate: '2021-05-20', purchaseValue: 120000, currentValue: 85000, lastMaintenanceDate: '2024-09-20' },
  { id: 'EQ003', name: 'رافعة برجية 50 طن', type: 'معدات رفع', status: 'in-use', location: 'موقع مجمع النخيل', projectId: 'P002', purchaseDate: '2020-08-10', purchaseValue: 1500000, currentValue: 1100000, lastMaintenanceDate: '2024-11-01' },
  { id: 'EQ004', name: 'مولد كهربائي 500 KVA', type: 'معدات كهربائية', status: 'in-use', location: 'موقع برج الزهراء', projectId: 'P001', purchaseDate: '2021-11-30', purchaseValue: 280000, currentValue: 210000, lastMaintenanceDate: '2024-10-28' },
  { id: 'EQ005', name: 'قاطع أسفلت', type: 'معدات طرق', status: 'maintenance', location: 'ورشة الصيانة', purchaseDate: '2023-03-15', purchaseValue: 95000, currentValue: 80000, lastMaintenanceDate: '2024-11-20' },
];

export const mockInventory: InventoryItem[] = [
  { id: 'INV001', name: 'إسمنت بورتلاند', category: 'مواد بناء', unit: 'طن', quantity: 450, unitCost: 420, location: 'المستودع الرئيسي', reorderLevel: 100 },
  { id: 'INV002', name: 'حديد تسليح 16 مم', category: 'حديد', unit: 'طن', quantity: 85, unitCost: 2800, location: 'المستودع الرئيسي', reorderLevel: 50 },
  { id: 'INV003', name: 'بلاط سيراميك', category: 'تشطيبات', unit: 'م²', quantity: 3200, unitCost: 85, location: 'مستودع التشطيبات', reorderLevel: 500 },
  { id: 'INV004', name: 'أسلاك كهربائية', category: 'كهرباء', unit: 'متر', quantity: 5500, unitCost: 12, location: 'مستودع الكهرباء', reorderLevel: 1000 },
  { id: 'INV005', name: 'دهان خارجي', category: 'دهانات', unit: 'لتر', quantity: 850, unitCost: 45, location: 'مستودع التشطيبات', reorderLevel: 200 },
];

export const dashboardMetrics: DashboardMetrics = {
  activeProjects: 3,
  totalRevenue: 16300000,
  totalProfit: 4300000,
  cashFlow: 2850000,
  projectsCompleted: 8,
  avgProjectProgress: 60,
  partnersCount: 4,
  employeesCount: 6,
};
