import { mockEmployees } from '../data/mockData';

export function HR() {
  const totalSalaries = mockEmployees.reduce((sum, emp) => sum + emp.salary, 0);
  const activeEmployees = mockEmployees.filter(emp => emp.status === 'active').length;

  const departments = [...new Set(mockEmployees.map(emp => emp.department))];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">الموارد البشرية</h1>
          <p className="text-gray-600">إدارة الموظفين والرواتب والحضور</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
          <span>+</span>
          موظف جديد
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">👨‍💼</span>
          </div>
          <p className="text-blue-100 text-sm mb-2">إجمالي الموظفين</p>
          <p className="text-3xl font-bold">{mockEmployees.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">✅</span>
          </div>
          <p className="text-green-100 text-sm mb-2">الموظفون النشطون</p>
          <p className="text-3xl font-bold">{activeEmployees}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">🏢</span>
          </div>
          <p className="text-purple-100 text-sm mb-2">عدد الأقسام</p>
          <p className="text-3xl font-bold">{departments.length}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">💰</span>
          </div>
          <p className="text-orange-100 text-sm mb-2">إجمالي الرواتب الشهرية</p>
          <p className="text-3xl font-bold">{(totalSalaries / 1000).toFixed(0)} ألف</p>
        </div>
      </div>

      {/* Department Stats */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">توزيع الموظفين حسب القسم</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map(dept => {
            const deptEmployees = mockEmployees.filter(emp => emp.department === dept);
            const deptSalaries = deptEmployees.reduce((sum, emp) => sum + emp.salary, 0);
            const percentage = (deptEmployees.length / mockEmployees.length) * 100;

            return (
              <div key={dept} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-800">{dept}</h3>
                  <span className="text-2xl font-bold text-blue-600">{deptEmployees.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{percentage.toFixed(0)}% من الموظفين</span>
                  <span>{(deptSalaries / 1000).toFixed(0)} ألف ر.س</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">قائمة الموظفين</h2>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="بحث عن موظف..."
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>كل الأقسام</option>
                {departments.map(dept => (
                  <option key={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الاسم</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">المسمى الوظيفي</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">القسم</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الراتب</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">تاريخ التعيين</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">معلومات الاتصال</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الحالة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {employee.name.charAt(0)}
                      </div>
                      <p className="font-semibold text-gray-900">{employee.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{employee.position}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {employee.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {employee.salary.toLocaleString()} ر.س
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{employee.joinDate}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{employee.phone}</p>
                    <p className="text-sm text-gray-600">{employee.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        employee.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {employee.status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">ملخص الرواتب</h2>
          <div className="space-y-4">
            {departments.map(dept => {
              const deptSalaries = mockEmployees
                .filter(emp => emp.department === dept)
                .reduce((sum, emp) => sum + emp.salary, 0);
              const percentage = (deptSalaries / totalSalaries) * 100;

              return (
                <div key={dept}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-medium">{dept}</span>
                    <span className="text-gray-900 font-bold">
                      {deptSalaries.toLocaleString()} ر.س
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{percentage.toFixed(1)}% من إجمالي الرواتب</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-xl font-bold mb-6">الحضور والانصراف</h2>
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-indigo-100">الحاضرون اليوم</span>
                <span className="text-3xl font-bold">{activeEmployees - 1}</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-indigo-100">الغائبون</span>
                <span className="text-3xl font-bold">1</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-indigo-100">في إجازة</span>
                <span className="text-3xl font-bold">2</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-indigo-100">معدل الحضور</span>
                <span className="text-3xl font-bold">96%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
