import { useState } from 'react';
import Navbar from './Navbar';
import { Menu, X } from 'lucide-react';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`fixed left-0 top-16 bottom-0 w-64 bg-gray-50 border-r border-gray-200 transition-transform duration-300 z-30 overflow-y-auto lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="p-6 space-y-8">
            {/* Nav Header */}
            <div>
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Navigation</h2>
              <nav className="space-y-2">
                <a href="/" onClick={() => setSidebarOpen(false)} className="block px-4 py-2 rounded bg-blue-100 text-blue-700 font-medium hover:bg-blue-200">
                  Dashboard
                </a>
                <a href="/projects" onClick={() => setSidebarOpen(false)} className="block px-4 py-2 rounded text-gray-700 hover:bg-gray-200 font-medium">
                  Projects
                </a>
                <a href="/tasks" onClick={() => setSidebarOpen(false)} className="block px-4 py-2 rounded text-gray-700 hover:bg-gray-200 font-medium">
                  Tasks
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:ml-64 flex flex-col">
          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center p-4 bg-white border-b border-gray-200">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="w-full px-4 lg:px-8 py-6 lg:py-8">
              <div className="max-w-7xl mx-auto">
                {children}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-gray-800 text-white py-6 border-t border-gray-700 flex-shrink-0">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
              <p className="font-semibold">Task Keeper &copy; 2026</p>
              <p className="text-sm text-gray-400">Task Management System</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Layout;
