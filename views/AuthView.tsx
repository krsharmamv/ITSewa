import React, { useContext } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';

export const AuthView: React.FC = () => {
  const { login } = useContext(AppContext);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 p-4 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md z-10">
        <div className="text-center mb-10">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-3xl text-white font-bold mx-auto mb-4 shadow-lg shadow-blue-500/50">
                <i className="fa-solid fa-microchip"></i>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">IT Sewa</h1>
            <p className="text-blue-100">India's #1 On-Demand IT Service Platform</p>
        </div>

        <div className="space-y-4">
          <p className="text-center text-sm text-slate-300 uppercase tracking-widest mb-4">Select Role to Demo Login</p>
          
          <button
            onClick={() => login(UserRole.CUSTOMER)}
            className="w-full bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 px-6 rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-between group"
          >
            <span className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><i className="fa-solid fa-user"></i></span>
                Customer Login
            </span>
            <i className="fa-solid fa-arrow-right text-slate-300 group-hover:text-blue-600 transition-colors"></i>
          </button>

          <button
            onClick={() => login(UserRole.TECHNICIAN)}
            className="w-full bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 px-6 rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-between group"
          >
            <span className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><i className="fa-solid fa-screwdriver-wrench"></i></span>
                Technician Login
            </span>
            <i className="fa-solid fa-arrow-right text-slate-300 group-hover:text-green-600 transition-colors"></i>
          </button>

          <button
            onClick={() => login(UserRole.ADMIN)}
            className="w-full bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 px-6 rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-between group"
          >
             <span className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center"><i className="fa-solid fa-shield-halved"></i></span>
                Admin Login
            </span>
            <i className="fa-solid fa-arrow-right text-slate-300 group-hover:text-purple-600 transition-colors"></i>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
            <p>Secure Login via OTP / Password</p>
            <div className="flex justify-center gap-4 mt-2 text-xl">
                <i className="fab fa-google hover:text-white cursor-pointer transition-colors"></i>
                <i className="fab fa-apple hover:text-white cursor-pointer transition-colors"></i>
                <i className="fas fa-mobile-screen hover:text-white cursor-pointer transition-colors"></i>
            </div>
        </div>
      </div>
    </div>
  );
};