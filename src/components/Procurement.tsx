import { mockSuppliers, mockInventory } from '../data/mockData';

export function Procurement() {
  const totalInventoryValue = mockInventory.reduce((sum, item) => sum + item.quantity * item.unitCost, 0);
  const lowStockItems = mockInventory.filter(item => item.quantity <= item.reorderLevel);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">المشتريات والمخزون</h1>
          <p className="text-gray-600">إدارة الموردين والمخزون وأوامر الشراء</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
            <span>+</span>
            أمر شراء جديد
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">📦</span>
          </div>
          <p className="text-blue-100 text-sm mb-2">قيمة المخزون</p>
          <p className="text-3xl font-bold">{(totalInventoryValue / 1000000).toFixed(2)} م.ر</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">⚠️</span>
          </div>
          <p className="text-orange-100 text-sm mb-2">مواد منخفضة المخزون</p>
          <p className="text-3xl font-bold">{lowStockItems.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">🏪</span>
          </div>
          <p className="text-green-100 text-sm mb-2">عدد الموردين</p>
          <p className="text-3xl font-bold">{mockSuppliers.length}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">📋</span>
          </div>
          <p className="text-purple-100 text-sm mb-2">أوامر الشراء النشطة</p>
          <p className="text-3xl font-bold">12</p>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-orange-50 border-r-4 border-orange-500 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">⚠️</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-orange-800 mb-2">تنبيه: مواد منخفضة المخزون</h3>
              <p className="text-orange-700 mb-4">
                يوجد {lowStockItems.length} مادة وصلت إلى حد إعادة الطلب أو أقل. يرجى مراجعة المخزون وإصدار أوامر الشراء.
              </p>
              <div className="flex flex-wrap gap-2">
                {lowStockItems.map(item => (
                  <span key={item.id} className="bg-orange-200 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Suppliers Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">الموردين</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">اسم المورد</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التصنيف</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التقييم</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">عدد الطلبات</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">إجمالي القيمة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">معلومات الاتصال</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockSuppliers.map((supplier) => (
                <tr key={supplier.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{supplier.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{supplier.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(supplier.rating) ? 'text-yellow-500' : 'text-gray-300'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{supplier.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{supplier.totalOrders}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {(supplier.totalValue / 1000000).toFixed(2)} م.ر
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{supplier.phone}</p>
                    <p className="text-sm text-gray-600">{supplier.email}</p>
                  </td>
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

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">المخزون</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">اسم المادة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التصنيف</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الكمية المتاحة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الوحدة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">تكلفة الوحدة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">القيمة الإجمالية</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الموقع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockInventory.map((item) => {
                const totalValue = item.quantity * item.unitCost;
                const isLowStock = item.quantity <= item.reorderLevel;
                
                return (
                  <tr key={item.id} className={`hover:bg-gray-50 transition-colors ${isLowStock ? 'bg-orange-50' : ''}`}>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">{item.name}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{item.category}</td>
                    <td className="px-6 py-4">
                      <p className="text-lg font-bold text-gray-900">{item.quantity.toLocaleString()}</p>
                      <p className="text-xs text-gray-600">الحد الأدنى: {item.reorderLevel}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{item.unit}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {item.unitCost.toLocaleString()} ر.س
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {totalValue.toLocaleString()} ر.س
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{item.location}</td>
                    <td className="px-6 py-4">
                      {isLowStock ? (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700">
                          منخفض
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          متاح
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
