import { useState } from 'react';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'لوحة المعلومات', icon: '📊' },
  { id: 'projects', label: 'إدارة المشاريع', icon: '🏗️' },
  { id: 'partners', label: 'الشركاء والمساهمين', icon: '👥' },
  { id: 'finance', label: 'الوحدة المالية', icon: '💰' },
  { id: 'cards', label: 'البطاقات البنكية', icon: '💳' },
  { id: 'procurement', label: 'المشتريات والمخزون', icon: '📦' },
  { id: 'hr', label: 'الموارد البشرية', icon: '👨‍💼' },
  { id: 'equipment', label: 'إدارة المعدات', icon: '🚜' },
  { id: 'reports', label: 'التقارير والتحليلات', icon: '📈' },
];

interface SidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function Sidebar({ activeTab = 'dashboard', onTabChange }: SidebarProps) {
  const [active, setActive] = useState(activeTab);

  const handleClick = (id: string) => {
    setActive(id);
    onTabChange?.(id);
  };

  return (
    <aside className="w-72 bg-gradient-to-b from-blue-900 to-blue-800 text-white shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-blue-700">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
            <span className="text-3xl">🏢</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">نظام ERP</h1>
            <p className="text-xs text-blue-200">شركات المقاولات</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all ${
              active === item.id
                ? 'bg-white/20 backdrop-blur-sm shadow-lg scale-105'
                : 'hover:bg-white/10 hover:scale-102'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium text-sm">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full min-w-[24px] text-center">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 w-72 p-4 border-t border-blue-700">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-lg font-bold">
              م
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">م. محمد العمري</p>
              <p className="text-xs text-blue-200">مدير النظام</p>
            </div>
            <button className="text-blue-200 hover:text-white text-xl">⚙️</button>
          </div>
        </div>
      </div>
    </aside>
  );
}
