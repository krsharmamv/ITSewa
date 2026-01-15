import React, { useContext } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, notifications } = useContext(AppContext);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-800">
      {/* Sidebar / Mobile Header */}
      <aside className="bg-slate-900 text-white w-full md:w-64 flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center justify-between md:justify-start gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl font-bold shadow-lg shadow-blue-500/50">
                <i className="fa-solid fa-microchip"></i>
            </div>
          <span className="text-xl font-bold tracking-tight">IT Sewa</span>
        </div>

        <nav className="flex-1 px-4 pb-4 space-y-2 overflow-y-auto">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4 px-2">Menu</div>
            
            <NavItem icon="fa-home" label="Dashboard" active />
            {user?.role === UserRole.CUSTOMER && (
                <>
                    <NavItem icon="fa-magnifying-glass" label="Find Services" />
                    <NavItem icon="fa-clock-rotate-left" label="My Bookings" />
                    <NavItem icon="fa-wallet" label="Wallet" />
                </>
            )}
            {user?.role === UserRole.TECHNICIAN && (
                <>
                    <NavItem icon="fa-briefcase" label="Job Board" />
                    <NavItem icon="fa-chart-line" label="Earnings" />
                    <NavItem icon="fa-certificate" label="My Skills" />
                </>
            )}
            {user?.role === UserRole.ADMIN && (
                <>
                    <NavItem icon="fa-users" label="Users" />
                    <NavItem icon="fa-list" label="Services" />
                    <NavItem icon="fa-file-invoice" label="Reports" />
                </>
            )}
            
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-8 px-2">Account</div>
            <NavItem icon="fa-user" label="Profile" />
            <NavItem icon="fa-gear" label="Settings" />
            <NavItem icon="fa-headset" label="Support" />
            
            <button onClick={logout} className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg transition-colors">
                <i className="fa-solid fa-right-from-bracket"></i>
                <span className="font-medium">Logout</span>
            </button>
        </nav>

        <div className="p-4 bg-slate-800 m-4 rounded-xl border border-slate-700">
            <div className="flex items-center gap-3">
                <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} className="w-10 h-10 rounded-full border-2 border-blue-500" alt="Profile" />
                <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate">{user?.name}</p>
                    <p className="text-xs text-slate-400 truncate capitalize">{user?.role.toLowerCase()}</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
            <h1 className="text-xl font-semibold text-slate-700">
                {user?.role === UserRole.CUSTOMER ? 'Service Dashboard' : 
                 user?.role === UserRole.TECHNICIAN ? 'Technician Portal' : 'Admin Control Panel'}
            </h1>
            <div className="flex items-center gap-4">
                <div className="relative">
                    <i className="fa-solid fa-bell text-slate-400 text-lg hover:text-blue-600 cursor-pointer transition-colors"></i>
                    {notifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    )}
                </div>
            </div>
        </header>
        
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50 relative">
            {notifications.length > 0 && (
                <div className="fixed top-20 right-8 z-50 space-y-2">
                    {notifications.map(n => (
                        <div key={n.id} className={`p-4 rounded-lg shadow-lg text-white text-sm animate-fade-in-down flex items-center gap-3 w-80 ${
                            n.type === 'success' ? 'bg-green-600' : 
                            n.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
                        }`}>
                            <i className={`fa-solid ${n.type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}`}></i>
                            {n.message}
                        </div>
                    ))}
                </div>
            )}
            {children}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: string, label: string, active?: boolean }> = ({ icon, label, active }) => (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
        <i className={`fa-solid ${icon} w-5 text-center`}></i>
        <span className="font-medium text-sm">{label}</span>
    </div>
);
