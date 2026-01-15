import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Booking, BookingStatus, UserRole } from '../types';

export const TechnicianView: React.FC = () => {
  const { bookings, updateBookingStatus, user } = useContext(AppContext);

  // Filter jobs relevant to technician
  // In a real app, backend would filter this. Here we check status and assignment.
  const activeJobs = bookings.filter(b => b.technicianId === user?.id && b.status !== BookingStatus.COMPLETED && b.status !== BookingStatus.CANCELLED);
  const availableJobs = bookings.filter(b => b.status === BookingStatus.REQUESTED || (b.status === BookingStatus.ASSIGNED && b.technicianId === user?.id && b.timeline.every(t => t.status !== BookingStatus.IN_PROGRESS)));

  const handleAcceptJob = (id: string) => {
    updateBookingStatus(id, BookingStatus.ASSIGNED, user?.id);
  };

  const handleStartJob = (id: string) => {
    updateBookingStatus(id, BookingStatus.IN_PROGRESS);
  };

  const handleCompleteJob = (id: string) => {
    updateBookingStatus(id, BookingStatus.COMPLETED);
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl"><i className="fa-solid fa-briefcase"></i></div>
            <div>
                <p className="text-slate-500 text-xs font-bold uppercase">Active Jobs</p>
                <p className="text-2xl font-bold text-slate-800">{activeJobs.length}</p>
            </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl"><i className="fa-solid fa-indian-rupee-sign"></i></div>
            <div>
                <p className="text-slate-500 text-xs font-bold uppercase">Earnings Today</p>
                <p className="text-2xl font-bold text-slate-800">₹4,200</p>
            </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-xl"><i className="fa-solid fa-star"></i></div>
            <div>
                <p className="text-slate-500 text-xs font-bold uppercase">Rating</p>
                <p className="text-2xl font-bold text-slate-800">{user?.rating || 4.5}</p>
            </div>
        </div>
         <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xl"><i className="fa-solid fa-clock-rotate-left"></i></div>
            <div>
                <p className="text-slate-500 text-xs font-bold uppercase">Completed</p>
                <p className="text-2xl font-bold text-slate-800">128</p>
            </div>
        </div>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row h-[600px]">
          {/* Map View Panel (Simulated) */}
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 p-1 flex flex-col relative overflow-hidden group">
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1 rounded-md shadow-sm text-xs font-bold">
                  <i className="fa-solid fa-location-dot text-red-500 mr-1"></i> Live Job Map
              </div>
              {/* Mock Map Background */}
              <div className="w-full h-full bg-slate-200 relative">
                 <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Google_Maps_Logo_2020.svg/2275px-Google_Maps_Logo_2020.svg.png')] bg-cover bg-center grayscale"></div>
                 {/* Map Pins */}
                 <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                     <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg animate-bounce flex items-center justify-center text-white text-xs">
                        <i className="fa-solid fa-user"></i>
                     </div>
                     <div className="bg-white px-2 py-1 rounded shadow text-xs absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">Current Job</div>
                 </div>
              </div>
          </div>

          {/* Job List Panel */}
          <div className="w-full lg:w-96 flex flex-col gap-4 overflow-y-auto pr-2">
            <h3 className="font-bold text-slate-700 sticky top-0 bg-slate-50 py-2">Incoming Requests</h3>
            
            {/* Hardcoded Demo Requests if empty for visualization */}
            {availableJobs.length === 0 && bookings.filter(b=>b.status === BookingStatus.REQUESTED).length === 0 && (
                <div className="p-8 text-center text-slate-400 border-2 border-dashed rounded-xl">
                    <i className="fa-solid fa-mug-hot text-3xl mb-2"></i>
                    <p>No new jobs right now.</p>
                </div>
            )}

            {[...bookings.filter(b=>b.status===BookingStatus.REQUESTED), ...availableJobs].map(job => (
                <div key={job.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded ${job.urgency === 'URGENT' || job.urgency === 'EMERGENCY' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                            {job.urgency}
                        </span>
                        <span className="text-sm font-bold text-slate-700">₹{job.totalAmount}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">Laptop Repair - Screen Issue</h4>
                    <p className="text-xs text-slate-500 mb-3"><i className="fa-solid fa-location-dot mr-1"></i> {job.location.address}</p>
                    
                    <div className="flex gap-2 mt-4">
                        {job.status === BookingStatus.REQUESTED && (
                            <button onClick={() => handleAcceptJob(job.id)} className="flex-1 bg-slate-900 text-white text-sm font-medium py-2 rounded-lg hover:bg-slate-800">Accept Job</button>
                        )}
                        {job.status === BookingStatus.ASSIGNED && (
                             <button onClick={() => handleStartJob(job.id)} className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700">Start Job</button>
                        )}
                        {job.status === BookingStatus.IN_PROGRESS && (
                             <button onClick={() => handleCompleteJob(job.id)} className="flex-1 bg-green-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-green-700">Complete</button>
                        )}
                         <button className="w-10 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200"><i className="fa-solid fa-phone"></i></button>
                    </div>
                </div>
            ))}
          </div>
      </div>
    </div>
  );
};