import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Projects } from './components/Projects';
import { Partners } from './components/Partners';
import { Finance } from './components/Finance';
import { Procurement } from './components/Procurement';
import { HR } from './components/HR';
import { Equipment } from './components/Equipment';
import { Reports } from './components/Reports';
import BankCards from './components/BankCards';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <Projects />;
      case 'partners':
        return <Partners />;
      case 'finance':
        return <Finance />;
      case 'procurement':
        return <Procurement />;
      case 'hr':
        return <HR />;
      case 'equipment':
        return <Equipment />;
      case 'reports':
        return <Reports />;
      case 'cards':
        return <BankCards />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            fontFamily: 'Cairo, sans-serif',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Layout activeTab={activeTab} onTabChange={setActiveTab}>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          {/* Top Bar */}
          <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10 backdrop-blur-sm bg-white/95">
            <div className="px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {activeTab === 'dashboard' && 'لوحة المعلومات'}
                    {activeTab === 'projects' && 'إدارة المشاريع'}
                    {activeTab === 'partners' && 'الشركاء والمساهمين'}
                    {activeTab === 'finance' && 'الوحدة المالية'}
                    {activeTab === 'procurement' && 'المشتريات والمخزون'}
                    {activeTab === 'hr' && 'الموارد البشرية'}
                    {activeTab === 'equipment' && 'إدارة المعدات'}
                    {activeTab === 'reports' && 'التقارير والتحليلات'}
                    {activeTab === 'cards' && 'البطاقات البنكية'}
                  </h2>
                </div>
                <div className="flex items-center gap-4">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                    <span className="text-2xl">🔔</span>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <span className="text-2xl">⚙️</span>
                  </button>
                  <div className="text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg">
                    {new Date().toLocaleDateString('ar-SA', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </Layout>
    </AppProvider>
  );
}
