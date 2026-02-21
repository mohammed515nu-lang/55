import { mockPartners, mockDividends } from '../data/mockData';

export function Partners() {
  const totalInvestment = mockPartners.reduce((sum, p) => sum + p.investmentAmount, 0);
  const totalDividends = mockPartners.reduce((sum, p) => sum + p.totalDividends, 0);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">إدارة الشركاء والمساهمين</h1>
          <p className="text-gray-600">إدارة هيكل الملكية وتوزيع الأرباح</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
          <span>+</span>
          شريك جديد
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-2">عدد الشركاء</p>
          <p className="text-4xl font-bold">{mockPartners.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm mb-2">إجمالي رأس المال</p>
          <p className="text-3xl font-bold">{(totalInvestment / 1000000).toFixed(1)} م.ر</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-purple-100 text-sm mb-2">إجمالي الأرباح الموزعة</p>
          <p className="text-3xl font-bold">{(totalDividends / 1000000).toFixed(1)} م.ر</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-orange-100 text-sm mb-2">العائد على الاستثمار</p>
          <p className="text-3xl font-bold">{((totalDividends / totalInvestment) * 100).toFixed(1)}%</p>
        </div>
      </div>

      {/* Ownership Structure */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">هيكل الملكية</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pie Chart Visual */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              {mockPartners.map((partner, index) => {
                const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B'];
                const previousPercentages = mockPartners
                  .slice(0, index)
                  .reduce((sum, p) => sum + p.ownershipPercentage, 0);
                const rotation = (previousPercentages / 100) * 360;
                const angle = (partner.ownershipPercentage / 100) * 360;

                return (
                  <div
                    key={partner.id}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(from ${rotation}deg, ${colors[index]} 0deg ${angle}deg, transparent ${angle}deg)`,
                    }}
                  />
                );
              })}
              <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-800">100%</p>
                  <p className="text-sm text-gray-600">رأس المال</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-3">
            {mockPartners.map((partner, index) => {
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'];
              return (
                <div key={partner.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${colors[index]}`}></div>
                    <div>
                      <p className="font-semibold text-gray-800">{partner.name}</p>
                      <p className="text-sm text-gray-600">{partner.email}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-gray-800">{partner.ownershipPercentage}%</p>
                    <p className="text-xs text-gray-600">
                      {(partner.investmentAmount / 1000000).toFixed(1)} م.ر
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Partners Details */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الشريك</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">نسبة الملكية</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الاستثمار</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">إجمالي الأرباح</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الرصيد الحالي</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">تاريخ الانضمام</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockPartners.map((partner) => (
                <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{partner.name}</p>
                      <p className="text-sm text-gray-600">{partner.email}</p>
                      <p className="text-sm text-gray-500">{partner.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-2xl font-bold text-blue-600">{partner.ownershipPercentage}%</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {(partner.investmentAmount / 1000000).toFixed(2)} م.ر
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">
                    {(partner.totalDividends / 1000000).toFixed(2)} م.ر
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-purple-600">
                    {partner.currentBalance.toLocaleString()} ر.س
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{partner.joinDate}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dividend Distribution History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">سجل توزيع الأرباح</h2>
        <div className="space-y-6">
          {mockDividends.map((dividend) => (
            <div key={dividend.id} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{dividend.period}</h3>
                  <p className="text-sm text-gray-600">تاريخ التوزيع: {dividend.date}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600 mb-1">إجمالي الأرباح</p>
                  <p className="text-2xl font-bold text-green-600">
                    {(dividend.totalProfit / 1000000).toFixed(2)} م.ر
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dividend.distributions.map((dist) => (
                  <div
                    key={dist.partnerId}
                    className="bg-gray-50 rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">{dist.partnerName}</p>
                      <p className="text-sm text-gray-600">نسبة {dist.percentage}%</p>
                    </div>
                    <div className="text-left">
                      <p className="text-lg font-bold text-gray-800">
                        {(dist.amount / 1000).toLocaleString()} ألف ر.س
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          dist.status === 'paid'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {dist.status === 'paid' ? 'مدفوع' : 'معلق'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">أداء الشركاء</h2>
          <div className="space-y-4">
            {mockPartners.map((partner) => {
              const roi = (partner.totalDividends / partner.investmentAmount) * 100;
              return (
                <div key={partner.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-gray-800">{partner.name}</p>
                    <span className="text-lg font-bold text-green-600">{roi.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                      style={{ width: `${Math.min(roi, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>استثمار: {(partner.investmentAmount / 1000000).toFixed(1)} م.ر</span>
                    <span>أرباح: {(partner.totalDividends / 1000000).toFixed(1)} م.ر</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-xl font-bold mb-6">توزيع الأرباح القادم</h2>
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-indigo-100 text-sm mb-1">الفترة المالية</p>
              <p className="text-2xl font-bold">الربع الأول 2025</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-indigo-100 text-sm mb-1">الربح المتوقع</p>
              <p className="text-2xl font-bold">3.2 مليون ر.س</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-indigo-100 text-sm mb-1">تاريخ التوزيع المتوقع</p>
              <p className="text-2xl font-bold">31 مارس 2025</p>
            </div>
            <button className="w-full bg-white text-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-all mt-4">
              احتساب التوزيع
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
