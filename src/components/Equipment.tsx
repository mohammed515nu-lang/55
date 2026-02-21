import { mockEquipment } from '../data/mockData';

export function Equipment() {
  const totalValue = mockEquipment.reduce((sum, eq) => sum + eq.currentValue, 0);
  const inUse = mockEquipment.filter(eq => eq.status === 'in-use').length;
  const available = mockEquipment.filter(eq => eq.status === 'available').length;
  const maintenance = mockEquipment.filter(eq => eq.status === 'maintenance').length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">إدارة المعدات</h1>
          <p className="text-gray-600">متابعة المعدات والآليات والصيانة</p>
        </div>
        <button className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
          <span>+</span>
          معدة جديدة
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">🚜</span>
          </div>
          <p className="text-blue-100 text-sm mb-2">إجمالي المعدات</p>
          <p className="text-3xl font-bold">{mockEquipment.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">✅</span>
          </div>
          <p className="text-green-100 text-sm mb-2">متاحة</p>
          <p className="text-3xl font-bold">{available}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">⚙️</span>
          </div>
          <p className="text-orange-100 text-sm mb-2">قيد الاستخدام</p>
          <p className="text-3xl font-bold">{inUse}</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">🔧</span>
          </div>
          <p className="text-red-100 text-sm mb-2">تحت الصيانة</p>
          <p className="text-3xl font-bold">{maintenance}</p>
        </div>
      </div>

      {/* Equipment Value */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm mb-2">القيمة الإجمالية للمعدات</p>
            <p className="text-4xl font-bold">{(totalValue / 1000000).toFixed(2)} مليون ر.س</p>
            <p className="text-sm text-purple-200 mt-2">
              القيمة الأصلية: {(mockEquipment.reduce((sum, eq) => sum + eq.purchaseValue, 0) / 1000000).toFixed(2)} مليون ر.س
            </p>
          </div>
          <div className="text-6xl">💎</div>
        </div>
      </div>

      {/* Equipment Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">قائمة المعدات</h2>
            <div className="flex gap-3">
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>كل الحالات</option>
                <option>متاحة</option>
                <option>قيد الاستخدام</option>
                <option>تحت الصيانة</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>كل الأنواع</option>
                <option>معدات حفر</option>
                <option>معدات رفع</option>
                <option>معدات خرسانة</option>
              </select>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">اسم المعدة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">النوع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الحالة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الموقع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">تاريخ الشراء</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">قيمة الشراء</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">القيمة الحالية</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">آخر صيانة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockEquipment.map((equipment) => {
                const depreciation = ((equipment.purchaseValue - equipment.currentValue) / equipment.purchaseValue) * 100;
                
                return (
                  <tr key={equipment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">{equipment.name}</p>
                      {equipment.projectId && (
                        <p className="text-xs text-gray-600">مخصص لمشروع {equipment.projectId}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                        {equipment.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          equipment.status === 'available'
                            ? 'bg-green-100 text-green-700'
                            : equipment.status === 'in-use'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {equipment.status === 'available'
                          ? 'متاحة'
                          : equipment.status === 'in-use'
                          ? 'قيد الاستخدام'
                          : 'تحت الصيانة'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{equipment.location}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{equipment.purchaseDate}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {equipment.purchaseValue.toLocaleString()} ر.س
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {equipment.currentValue.toLocaleString()} ر.س
                      </p>
                      <p className="text-xs text-red-600">
                        استهلاك {depreciation.toFixed(1)}%
                      </p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{equipment.lastMaintenanceDate}</td>
                    <td className="px-6 py-4">
                      <button className="text-teal-600 hover:text-teal-700 font-medium text-sm">
                        عرض التفاصيل
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Maintenance Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">جدول الصيانة القادمة</h2>
          <div className="space-y-3">
            {mockEquipment.slice(0, 4).map(equipment => {
              const lastMaintenance = new Date(equipment.lastMaintenanceDate);
              const nextMaintenance = new Date(lastMaintenance);
              nextMaintenance.setMonth(nextMaintenance.getMonth() + 3);
              
              return (
                <div key={equipment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{equipment.name}</p>
                    <p className="text-sm text-gray-600">{equipment.type}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-gray-600">الصيانة القادمة</p>
                    <p className="font-semibold text-gray-800">{nextMaintenance.toLocaleDateString('ar-SA')}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">إحصائيات الاستخدام</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">معدل الاستخدام</span>
                <span className="text-2xl font-bold text-gray-800">{((inUse / mockEquipment.length) * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full"
                  style={{ width: `${(inUse / mockEquipment.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="border-b border-gray-200 pb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">معدل التوفر</span>
                <span className="text-2xl font-bold text-green-600">{((available / mockEquipment.length) * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                  style={{ width: `${(available / mockEquipment.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">في الصيانة</span>
                <span className="text-2xl font-bold text-red-600">{((maintenance / mockEquipment.length) * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full"
                  style={{ width: `${(maintenance / mockEquipment.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
