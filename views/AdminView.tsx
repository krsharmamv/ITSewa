import React, { useContext } from 'react';
import { AppContext } from '../App';
import { MOCK_USERS } from '../services/mockData';
import { BookingStatus } from '../types';

export const AdminView: React.FC = () => {
  const { bookings } = useContext(AppContext);

  // Mock Aggregated Data
  const totalRevenue = bookings.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalBookings = bookings.length;
  const activeTechnicians = MOCK_USERS.filter(u => u.role === 'TECHNICIAN').length;

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPICard title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} icon="fa-chart-pie" color="bg-indigo-500" />
        <KPICard title="Total Bookings" value={totalBookings.toString()} icon="fa-calendar-check" color="bg-blue-500" />
        <KPICard title="Active Technicians" value={activeTechnicians.toString()} icon="fa-users-gear" color="bg-orange-500" />
        <KPICard title="Pending Disputes" value="2" icon="fa-triangle-exclamation" color="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
                <h3 className="font-bold text-slate-700">Recent Booking Activity</h3>
                <button className="text-xs text-blue-600 font-bold hover:underline">View All</button>
            </div>
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                    <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {bookings.slice(0, 5).map(b => (
                        <tr key={b.id} className="hover:bg-slate-50">
                            <td className="px-4 py-3 font-mono text-xs">{b.id}</td>
                            <td className="px-4 py-3"><span className={`text-xs font-bold ${b.status === BookingStatus.COMPLETED ? 'text-green-600' : 'text-blue-600'}`}>{b.status}</span></td>
                            <td className="px-4 py-3">₹{b.totalAmount}</td>
                            <td className="px-4 py-3 text-right">
                                <button className="text-slate-400 hover:text-slate-700"><i className="fa-solid fa-ellipsis-vertical"></i></button>
                            </td>
                        </tr>
                    ))}
                    {bookings.length === 0 && (
                        <tr><td colSpan={4} className="p-4 text-center text-slate-400">No data available</td></tr>
                    )}
                </tbody>
            </table>
        </div>

        {/* GST & Tax Report Mock */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-slate-700">Tax Reports (GST)</h3>
                 <select className="border rounded text-sm p-1"><option>This Month</option></select>
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 rounded flex items-center justify-center text-slate-500"><i className="fa-solid fa-file-invoice"></i></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800">IGST Collection</p>
                            <p className="text-xs text-slate-500">18% Integrated Tax</p>
                        </div>
                    </div>
                    <span className="font-mono font-bold">₹{(totalRevenue * 0.18).toFixed(2)}</span>
                </div>
                 <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 rounded flex items-center justify-center text-slate-500"><i className="fa-solid fa-building-columns"></i></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800">Platform Fees</p>
                            <p className="text-xs text-slate-500">20% Commission</p>
                        </div>
                    </div>
                    <span className="font-mono font-bold">₹{(totalRevenue * 0.20).toFixed(2)}</span>
                </div>
                
                <button className="w-full mt-4 border border-slate-300 rounded-lg py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2">
                    <i className="fa-solid fa-download"></i> Download Monthly Report
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

const KPICard: React.FC<{title: string, value: string, icon: string, color: string}> = ({title, value, icon, color}) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 ${color}`}></div>
        <div className="relative z-10">
            <div className={`w-12 h-12 rounded-lg ${color} text-white flex items-center justify-center text-xl mb-4 shadow-lg shadow-blue-500/20`}>
                <i className={`fa-solid ${icon}`}></i>
            </div>
            <h4 className="text-slate-500 text-sm font-bold uppercase tracking-wide mb-1">{title}</h4>
            <p className="text-3xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);
