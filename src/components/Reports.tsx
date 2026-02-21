import { mockProjects, mockTransactions, dashboardMetrics } from '../data/mockData';

export function Reports() {
  const totalRevenue = mockTransactions
    .filter(t => t.type === 'revenue' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = mockTransactions
    .filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = (netProfit / totalRevenue) * 100;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">التقارير والتحليلات</h1>
          <p className="text-gray-600">تقارير شاملة ومؤشرات الأداء الرئيسية</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
            <span>📊</span>
            تصدير التقارير
          </button>
          <button className="bg-white border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition-all flex items-center gap-2 font-semibold">
            <span>🖨️</span>
            طباعة
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-r-4 border-blue-500">
          <p className="text-gray-600 text-sm mb-2">إجمالي الإيرادات</p>
          <p className="text-3xl font-bold text-gray-800">{(totalRevenue / 1000000).toFixed(2)} م.ر</p>
          <p className="text-sm text-green-600 mt-2">↑ 12% عن الشهر السابق</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-r-4 border-red-500">
          <p className="text-gray-600 text-sm mb-2">إجمالي المصروفات</p>
          <p className="text-3xl font-bold text-gray-800">{(totalExpenses / 1000000).toFixed(2)} م.ر</p>
          <p className="text-sm text-red-600 mt-2">↑ 8% عن الشهر السابق</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-r-4 border-green-500">
          <p className="text-gray-600 text-sm mb-2">صافي الربح</p>
          <p className="text-3xl font-bold text-gray-800">{(netProfit / 1000000).toFixed(2)} م.ر</p>
          <p className="text-sm text-green-600 mt-2">↑ 15% عن الشهر السابق</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-r-4 border-purple-500">
          <p className="text-gray-600 text-sm mb-2">هامش الربح</p>
          <p className="text-3xl font-bold text-gray-800">{profitMargin.toFixed(1)}%</p>
          <p className="text-sm text-green-600 mt-2">↑ 2.3% عن الشهر السابق</p>
        </div>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Financial Reports */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-2xl">
              💰
            </div>
            <h2 className="text-xl font-bold text-gray-800">التقارير المالية</h2>
          </div>
          <div className="space-y-3">
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">قائمة الدخل</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">الميزانية العمومية</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">التدفقات النقدية</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تقرير الأرباح والخسائر</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تحليل التكاليف</span>
              <span className="text-blue-600">→</span>
            </button>
          </div>
        </div>

        {/* Project Reports */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl">
              🏗️
            </div>
            <h2 className="text-xl font-bold text-gray-800">تقارير المشاريع</h2>
          </div>
          <div className="space-y-3">
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تقرير التقدم الإجمالي</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تحليل الربحية</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">مقارنة الميزانيات</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تقرير جداول الكميات</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تقييم الأداء</span>
              <span className="text-blue-600">→</span>
            </button>
          </div>
        </div>

        {/* Partner Reports */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-2xl">
              👥
            </div>
            <h2 className="text-xl font-bold text-gray-800">تقارير الشركاء</h2>
          </div>
          <div className="space-y-3">
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">توزيع الأرباح</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">العائد على الاستثمار</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">الحسابات الجارية</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تقرير هيكل الملكية</span>
              <span className="text-blue-600">→</span>
            </button>
            <button className="w-full text-right px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all flex items-center justify-between">
              <span className="text-gray-800 font-medium">تحليل الأداء</span>
              <span className="text-blue-600">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Indicators */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">مؤشرات الأداء الرئيسية (KPIs)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <div className="text-4xl mb-3">📊</div>
            <p className="text-gray-600 text-sm mb-2">معدل نمو الإيرادات</p>
            <p className="text-3xl font-bold text-blue-600">+15.3%</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
            <div className="text-4xl mb-3">💎</div>
            <p className="text-gray-600 text-sm mb-2">العائد على الأصول (ROA)</p>
            <p className="text-3xl font-bold text-green-600">18.5%</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <div className="text-4xl mb-3">⚡</div>
            <p className="text-gray-600 text-sm mb-2">معدل دوران الأصول</p>
            <p className="text-3xl font-bold text-purple-600">2.8x</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
            <div className="text-4xl mb-3">🎯</div>
            <p className="text-gray-600 text-sm mb-2">معدل إنجاز المشاريع</p>
            <p className="text-3xl font-bold text-orange-600">92%</p>
          </div>
        </div>
      </div>

      {/* Project Performance */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">أداء المشاريع</h2>
        <div className="space-y-4">
          {mockProjects.map(project => {
            const profit = project.revenue - project.actualCost;
            const profitMargin = (profit / project.revenue) * 100;
            const budgetVariance = ((project.budget - project.actualCost) / project.budget) * 100;

            return (
              <div key={project.id} className="border border-gray-200 rounded-lg p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{project.name}</h3>
                    <p className="text-sm text-gray-600">{project.code}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-gray-600">الربح</p>
                    <p className={`text-xl font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {(profit / 1000000).toFixed(2)} م.ر
                    </p>
                    <p className="text-sm text-gray-600">هامش {profitMargin.toFixed(1)}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">الميزانية</p>
                    <p className="font-semibold text-gray-800">{(project.budget / 1000000).toFixed(1)} م.ر</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">التكلفة الفعلية</p>
                    <p className="font-semibold text-gray-800">{(project.actualCost / 1000000).toFixed(1)} م.ر</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">الإيرادات</p>
                    <p className="font-semibold text-green-600">{(project.revenue / 1000000).toFixed(1)} م.ر</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">انحراف الميزانية</p>
                    <p className={`font-semibold ${budgetVariance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {budgetVariance >= 0 ? '+' : ''}{budgetVariance.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">نسبة الإنجاز</span>
                    <span className="text-sm font-bold text-gray-800">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-xl font-bold mb-6">الملخص المالي السنوي</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-indigo-100">إجمالي الإيرادات</span>
              <span className="text-2xl font-bold">{(dashboardMetrics.totalRevenue / 1000000).toFixed(2)} م.ر</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-indigo-100">إجمالي المصروفات</span>
              <span className="text-2xl font-bold">
                {((dashboardMetrics.totalRevenue - dashboardMetrics.totalProfit) / 1000000).toFixed(2)} م.ر
              </span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-indigo-100">صافي الربح</span>
              <span className="text-2xl font-bold">{(dashboardMetrics.totalProfit / 1000000).toFixed(2)} م.ر</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-indigo-100">هامش الربح الصافي</span>
              <span className="text-2xl font-bold">
                {((dashboardMetrics.totalProfit / dashboardMetrics.totalRevenue) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-xl font-bold mb-6">نظرة عامة على الشركة</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-teal-100">المشاريع النشطة</span>
              <span className="text-2xl font-bold">{dashboardMetrics.activeProjects}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-teal-100">المشاريع المكتملة</span>
              <span className="text-2xl font-bold">{dashboardMetrics.projectsCompleted}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/20">
              <span className="text-teal-100">عدد الشركاء</span>
              <span className="text-2xl font-bold">{dashboardMetrics.partnersCount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-teal-100">عدد الموظفين</span>
              <span className="text-2xl font-bold">{dashboardMetrics.employeesCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
