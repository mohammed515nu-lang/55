import { mockTransactions } from '../data/mockData';

export function Finance() {
  const totalRevenue = mockTransactions
    .filter((t) => t.type === 'revenue' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter((t) => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDividends = mockTransactions
    .filter((t) => t.type === 'dividend' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalRevenue - totalExpenses;

  const revenueByCategory = mockTransactions
    .filter((t) => t.type === 'revenue')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const expenseByCategory = mockTransactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">الوحدة المالية</h1>
          <p className="text-gray-600">إدارة الحسابات والتقارير المالية</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
            <span>+</span>
            إيراد جديد
          </button>
          <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
            <span>+</span>
            مصروف جديد
          </button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">💰</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm">+12%</span>
          </div>
          <p className="text-green-100 text-sm mb-2">إجمالي الإيرادات</p>
          <p className="text-3xl font-bold">{(totalRevenue / 1000000).toFixed(2)} م.ر</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">💸</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm">+8%</span>
          </div>
          <p className="text-red-100 text-sm mb-2">إجمالي المصروفات</p>
          <p className="text-3xl font-bold">{(totalExpenses / 1000000).toFixed(2)} م.ر</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">📈</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm">+15%</span>
          </div>
          <p className="text-blue-100 text-sm mb-2">صافي الربح</p>
          <p className="text-3xl font-bold">{(netProfit / 1000000).toFixed(2)} م.ر</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">💵</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm">-</span>
          </div>
          <p className="text-purple-100 text-sm mb-2">الأرباح الموزعة</p>
          <p className="text-3xl font-bold">{(totalDividends / 1000000).toFixed(2)} م.ر</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">تفصيل الإيرادات</h2>
          <div className="space-y-4">
            {Object.entries(revenueByCategory).map(([category, amount]) => {
              const percentage = (amount / totalRevenue) * 100;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-medium">{category}</span>
                    <span className="text-gray-900 font-bold">
                      {(amount / 1000000).toFixed(2)} م.ر
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{percentage.toFixed(1)}% من الإيرادات</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">تفصيل المصروفات</h2>
          <div className="space-y-4">
            {Object.entries(expenseByCategory).map(([category, amount]) => {
              const percentage = (amount / totalExpenses) * 100;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-medium">{category}</span>
                    <span className="text-gray-900 font-bold">
                      {(amount / 1000000).toFixed(2)} م.ر
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{percentage.toFixed(1)}% من المصروفات</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">آخر المعاملات المالية</h2>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>كل المعاملات</option>
              <option>الإيرادات فقط</option>
              <option>المصروفات فقط</option>
              <option>توزيعات الأرباح</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التاريخ</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">النوع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الوصف</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التصنيف</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">المبلغ</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-700">{transaction.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.type === 'revenue'
                          ? 'bg-green-100 text-green-700'
                          : transaction.type === 'expense'
                          ? 'bg-red-100 text-red-700'
                          : transaction.type === 'dividend'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {transaction.type === 'revenue'
                        ? 'إيراد'
                        : transaction.type === 'expense'
                        ? 'مصروف'
                        : transaction.type === 'dividend'
                        ? 'توزيع أرباح'
                        : 'استثمار'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                    {transaction.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{transaction.category}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-sm font-bold ${
                        transaction.type === 'revenue'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {transaction.type === 'revenue' ? '+' : '-'}
                      {transaction.amount.toLocaleString()} ر.س
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {transaction.status === 'completed' ? 'مكتمل' : 'معلق'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Financial Ratios */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">النسب المالية الرئيسية</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">هامش الربح الإجمالي</span>
              <span className="text-xl font-bold text-gray-800">
                {((netProfit / totalRevenue) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">نسبة المصروفات</span>
              <span className="text-xl font-bold text-gray-800">
                {((totalExpenses / totalRevenue) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">معدل الدوران</span>
              <span className="text-xl font-bold text-gray-800">2.8x</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">التدفقات النقدية</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">التدفق التشغيلي</span>
              <span className="text-xl font-bold text-green-600">+4.2 م.ر</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">التدفق الاستثماري</span>
              <span className="text-xl font-bold text-red-600">-1.5 م.ر</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">التدفق التمويلي</span>
              <span className="text-xl font-bold text-blue-600">+0.8 م.ر</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-lg font-bold mb-4">الميزانية العمومية</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/20">
              <span className="text-teal-100">إجمالي الأصول</span>
              <span className="text-xl font-bold">42.5 م.ر</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-white/20">
              <span className="text-teal-100">إجمالي الخصوم</span>
              <span className="text-xl font-bold">18.3 م.ر</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-teal-100">حقوق الملكية</span>
              <span className="text-xl font-bold">24.2 م.ر</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
