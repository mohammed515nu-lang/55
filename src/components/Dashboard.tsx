import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext';
import { TrendingUp, DollarSign, CheckCircle, Users, Building2, Briefcase, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const { projects, partners, transactions, employees } = useApp();

  // حساب المؤشرات
  const activeProjects = projects.filter(p => p.status !== 'completed').length;
  const totalRevenue = transactions
    .filter(t => t.type === 'revenue')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const avgProgress = projects.length > 0
    ? projects.reduce((sum, p) => sum + p.progress, 0) / projects.length
    : 0;

  const stats = [
    {
      title: 'المشاريع النشطة',
      value: activeProjects.toString(),
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
    },
    {
      title: 'إجمالي الإيرادات',
      value: `${totalRevenue.toLocaleString()} د.ك`,
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      change: '+23%',
    },
    {
      title: 'صافي الربح',
      value: `${netProfit.toLocaleString()} د.ك`,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      change: '+18%',
    },
    {
      title: 'المشاريع المكتملة',
      value: completedProjects.toString(),
      icon: CheckCircle,
      color: 'from-teal-500 to-teal-600',
      change: '+5',
    },
    {
      title: 'عدد الشركاء',
      value: partners.length.toString(),
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      change: partners.length.toString(),
    },
    {
      title: 'عدد الموظفين',
      value: employees.length.toString(),
      icon: Briefcase,
      color: 'from-pink-500 to-pink-600',
      change: employees.filter(e => e.status === 'active').length.toString(),
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-xl"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">مرحباً بك في نظام ERP</h1>
        <p className="text-blue-100 text-sm sm:text-base lg:text-lg">نظام متكامل لإدارة شركات المقاولات</p>
        <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:shadow-lg transition-all text-sm sm:text-base"
          >
            إضافة مشروع جديد
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/20 backdrop-blur-sm text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white/30 transition-all text-sm sm:text-base"
          >
            عرض التقارير
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.title}
            variants={item}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`bg-gradient-to-br ${stat.color} rounded-lg sm:rounded-xl p-4 sm:p-6 text-white shadow-lg cursor-pointer`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm opacity-90 mb-1 sm:mb-2">{stat.title}</p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 break-words">{stat.value}</h3>
                <div className="flex items-center gap-1 text-xs opacity-75">
                  <TrendingUp size={12} className="sm:w-4 sm:h-4" />
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-2 sm:p-3 rounded-lg flex-shrink-0">
                <stat.icon size={20} className="sm:w-7 sm:h-7" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Projects Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Active Projects */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800">المشاريع الجارية</h2>
            <span className="bg-blue-100 text-blue-600 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
              {activeProjects} مشروع
            </span>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {projects.filter(p => p.status !== 'completed').slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2 sm:mb-3 gap-2">
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base flex-1 truncate">{project.name}</h3>
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                    project.status === 'execution' ? 'bg-blue-100 text-blue-600' :
                    project.status === 'design' ? 'bg-purple-100 text-purple-600' :
                    project.status === 'planning' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {project.status === 'execution' ? 'تنفيذ' :
                     project.status === 'design' ? 'تصميم' :
                     project.status === 'planning' ? 'تخطيط' : 'تشطيب'}
                  </span>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-1">
                    <span>نسبة الإنجاز</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-1.5 sm:h-2 rounded-full"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between text-xs text-gray-500 mt-2 gap-1 sm:gap-0">
                  <span className="truncate">العميل: {project.client}</span>
                  <span className="font-semibold">{project.budget.toLocaleString()} د.ك</span>
                </div>
              </motion.div>
            ))}
            {activeProjects === 0 && (
              <div className="text-center py-8 text-gray-400">
                <AlertCircle size={48} className="mx-auto mb-3 opacity-50" />
                <p>لا توجد مشاريع جارية حالياً</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Financial Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6"
        >
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">الملخص المالي</h2>
          
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-green-700 mb-1">إجمالي الإيرادات</p>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-green-800 break-words">{totalRevenue.toLocaleString()} د.ك</h3>
                </div>
                <div className="bg-green-200 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <TrendingUp className="text-green-700" size={20} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-red-700 mb-1">إجمالي المصروفات</p>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-800 break-words">{totalExpenses.toLocaleString()} د.ك</h3>
                </div>
                <div className="bg-red-200 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <DollarSign className="text-red-700" size={20} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-purple-700 mb-1">صافي الربح</p>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-purple-800 break-words">{netProfit.toLocaleString()} د.ك</h3>
                </div>
                <div className="bg-purple-200 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <CheckCircle className="text-purple-700" size={20} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-blue-700 mb-1">متوسط نسبة الإنجاز</p>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-800">{avgProgress.toFixed(1)}%</h3>
                </div>
                <div className="bg-blue-200 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <Building2 className="text-blue-700" size={20} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6"
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">آخر المعاملات المالية</h2>
        
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-600">التاريخ</th>
                <th className="text-right py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-600">النوع</th>
                <th className="text-right py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-600">الوصف</th>
                <th className="text-right py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-600">الفئة</th>
                <th className="text-right py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-600">المبلغ</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((transaction, idx) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.05 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm text-gray-600 whitespace-nowrap">{transaction.date}</td>
                  <td className="py-2 sm:py-3 px-2 sm:px-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      transaction.type === 'revenue' ? 'bg-green-100 text-green-600' :
                      transaction.type === 'expense' ? 'bg-red-100 text-red-600' :
                      transaction.type === 'dividend' ? 'bg-purple-100 text-purple-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {transaction.type === 'revenue' ? 'إيراد' :
                       transaction.type === 'expense' ? 'مصروف' :
                       transaction.type === 'dividend' ? 'توزيع أرباح' : 'استثمار'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">{transaction.description}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{transaction.category}</td>
                  <td className={`py-3 px-4 text-sm font-semibold ${
                    transaction.type === 'revenue' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'revenue' ? '+' : '-'}{transaction.amount.toLocaleString()} د.ك
                  </td>
                </motion.tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400">
                    لا توجد معاملات مالية
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
