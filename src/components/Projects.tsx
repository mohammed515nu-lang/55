import { useState } from 'react';
import { mockProjects } from '../data/mockData';
import { Project } from '../types';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [view, setView] = useState<'list' | 'details'>('list');

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setView('details');
  };

  const handleBack = () => {
    setView('list');
    setSelectedProject(null);
  };

  if (view === 'details' && selectedProject) {
    return <ProjectDetails project={selectedProject} onBack={handleBack} />;
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">إدارة المشاريع</h1>
          <p className="text-gray-600">متابعة وإدارة جميع المشاريع الإنشائية</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold">
          <span>+</span>
          مشروع جديد
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm mb-1">إجمالي المشاريع</p>
          <p className="text-3xl font-bold text-gray-800">{mockProjects.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-green-500">
          <p className="text-gray-600 text-sm mb-1">قيد التنفيذ</p>
          <p className="text-3xl font-bold text-gray-800">
            {mockProjects.filter(p => p.status === 'execution').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-500">
          <p className="text-gray-600 text-sm mb-1">في مرحلة التصميم</p>
          <p className="text-3xl font-bold text-gray-800">
            {mockProjects.filter(p => p.status === 'design').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-purple-500">
          <p className="text-gray-600 text-sm mb-1">التشطيبات</p>
          <p className="text-3xl font-bold text-gray-800">
            {mockProjects.filter(p => p.status === 'finishing').length}
          </p>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">كود المشروع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">اسم المشروع</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">العميل</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الحالة</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">نسبة الإنجاز</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الميزانية</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">التكلفة الفعلية</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{project.code}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{project.name}</p>
                      <p className="text-xs text-gray-500">{project.startDate} - {project.endDate}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{project.client}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'execution'
                          ? 'bg-blue-100 text-blue-700'
                          : project.status === 'design'
                          ? 'bg-purple-100 text-purple-700'
                          : project.status === 'finishing'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {project.status === 'execution'
                        ? 'قيد التنفيذ'
                        : project.status === 'design'
                        ? 'التصميم'
                        : project.status === 'finishing'
                        ? 'التشطيبات'
                        : project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {(project.budget / 1000000).toFixed(1)} م.ر
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {(project.actualCost / 1000000).toFixed(1)} م.ر
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleProjectClick(project)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProjectDetails({ project, onBack }: { project: Project; onBack: () => void }) {
  const profit = project.revenue - project.actualCost;
  const profitMargin = (profit / project.revenue) * 100;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={onBack}
          className="text-blue-600 hover:text-blue-700 font-medium mb-4 flex items-center gap-2"
        >
          <span>→</span>
          العودة للقائمة
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{project.name}</h1>
            <p className="text-gray-600">{project.client} • {project.code}</p>
          </div>
          <span
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              project.status === 'execution'
                ? 'bg-blue-100 text-blue-700'
                : project.status === 'design'
                ? 'bg-purple-100 text-purple-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {project.status === 'execution'
              ? 'قيد التنفيذ'
              : project.status === 'design'
              ? 'مرحلة التصميم'
              : 'التشطيبات'}
          </span>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-2">الميزانية المعتمدة</p>
          <p className="text-3xl font-bold">{(project.budget / 1000000).toFixed(1)} م.ر</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-red-100 text-sm mb-2">التكلفة الفعلية</p>
          <p className="text-3xl font-bold">{(project.actualCost / 1000000).toFixed(1)} م.ر</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm mb-2">الإيرادات</p>
          <p className="text-3xl font-bold">{(project.revenue / 1000000).toFixed(1)} م.ر</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-purple-100 text-sm mb-2">الربح المتوقع</p>
          <p className="text-3xl font-bold">{(profit / 1000000).toFixed(1)} م.ر</p>
          <p className="text-sm text-purple-100 mt-1">هامش {profitMargin.toFixed(1)}%</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">نسبة الإنجاز الكلية</h2>
        <div className="mb-2">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">التقدم الإجمالي</span>
            <span className="text-2xl font-bold text-gray-800">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all"
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Stages */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">مراحل المشروع</h2>
        <div className="space-y-4">
          {project.stages.map((stage, index) => (
            <div key={stage.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      stage.status === 'completed'
                        ? 'bg-green-500 text-white'
                        : stage.status === 'in-progress'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{stage.name}</h3>
                    <p className="text-sm text-gray-500">
                      {stage.startDate} - {stage.endDate}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    stage.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : stage.status === 'in-progress'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {stage.status === 'completed'
                    ? 'مكتمل'
                    : stage.status === 'in-progress'
                    ? 'جاري'
                    : 'معلق'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      stage.status === 'completed'
                        ? 'bg-green-500'
                        : stage.status === 'in-progress'
                        ? 'bg-blue-500'
                        : 'bg-gray-400'
                    }`}
                    style={{ width: `${stage.progress}%` }}
                  ></div>
                </div>
                <span className="text-sm font-semibold text-gray-700 w-12 text-left">
                  {stage.progress}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOQ */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">جدول الكميات (BoQ)</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">البند</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الوحدة</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الكمية</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">سعر الوحدة</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الإجمالي المخطط</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">التكلفة الفعلية</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الفرق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {project.boq.map((item) => {
                const variance = item.totalPrice - item.actualCost;
                const variancePercent = (variance / item.totalPrice) * 100;
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.unit}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.quantity.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.unitPrice.toLocaleString()} ر.س</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                      {item.totalPrice.toLocaleString()} ر.س
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                      {item.actualCost.toLocaleString()} ر.س
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-sm font-semibold ${
                          variance >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {variance >= 0 ? '+' : ''}
                        {variance.toLocaleString()} ر.س
                        <br />
                        <span className="text-xs">({variancePercent.toFixed(1)}%)</span>
                      </span>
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
