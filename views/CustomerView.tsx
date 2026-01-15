import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Service, ServiceCategory, Booking, Urgency, BookingStatus } from '../types';
import { getGeminiResponse } from '../services/geminiService';

export const CustomerView: React.FC = () => {
  const { services, bookings, user } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'ALL'>('ALL');
  const [showBookingModal, setShowBookingModal] = useState<Service | null>(null);
  
  // Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{sender: 'user'|'bot', text: string}[]>([
    {sender: 'bot', text: 'Hi! I am your IT Assistant. Describe your problem, and I will suggest the right service.'}
  ]);
  const [chatInput, setChatInput] = useState('');

  const filteredServices = selectedCategory === 'ALL' 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  const myBookings = bookings.filter(b => b.customerId === user?.id).sort((a,b) => b.createdAt - a.createdAt);

  const handleSendMessage = async () => {
    if(!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, {sender: 'user', text: userMsg}]);
    setChatInput('');
    
    // Call Gemini
    const response = await getGeminiResponse(userMsg);
    setChatMessages(prev => [...prev, {sender: 'bot', text: response}]);
  };

  return (
    <div className="space-y-8">
      
      {/* Search and Filter */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">What service do you need today?</h2>
                <p className="text-slate-500">Select a category or browse all services below.</p>
            </div>
            <div className="relative w-full md:w-auto">
                <input type="text" placeholder="Search for 'Laptop repair'..." className="pl-10 pr-4 py-2 border rounded-lg w-full md:w-64 focus:ring-2 focus:ring-blue-500 outline-none" />
                <i className="fa-solid fa-search absolute left-3 top-3 text-slate-400"></i>
            </div>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <FilterButton active={selectedCategory === 'ALL'} onClick={() => setSelectedCategory('ALL')} label="All Services" icon="fa-th-large" />
            <FilterButton active={selectedCategory === ServiceCategory.REPAIR} onClick={() => setSelectedCategory(ServiceCategory.REPAIR)} label="Hardware Repair" icon="fa-screwdriver" />
            <FilterButton active={selectedCategory === ServiceCategory.SOFTWARE} onClick={() => setSelectedCategory(ServiceCategory.SOFTWARE)} label="Software & OS" icon="fa-laptop-code" />
            <FilterButton active={selectedCategory === ServiceCategory.NETWORKING} onClick={() => setSelectedCategory(ServiceCategory.NETWORKING)} label="Networking" icon="fa-wifi" />
            <FilterButton active={selectedCategory === ServiceCategory.CCTV} onClick={() => setSelectedCategory(ServiceCategory.CCTV)} label="CCTV & Security" icon="fa-video" />
        </div>
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => (
            <div key={service.id} className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                <div className="h-40 bg-slate-200 relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                    {service.remoteAvailable && (
                        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                            <i className="fa-solid fa-globe mr-1"></i> Remote Available
                        </span>
                    )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wide">{service.category}</span>
                        <span className="font-bold text-slate-800">₹{service.basePrice}{service.isHourly ? '/hr' : ''}</span>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800 mb-2">{service.title}</h3>
                    <p className="text-sm text-slate-500 mb-4 flex-1">{service.description}</p>
                    <button 
                        onClick={() => setShowBookingModal(service)}
                        className="w-full bg-slate-900 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition-colors"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        ))}
      </div>

      {/* Active Bookings Section */}
      {myBookings.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Your Recent Bookings</h3>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b">
                        <tr>
                            <th className="px-6 py-4">Service</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Technician</th>
                            <th className="px-6 py-4">Date & Time</th>
                            <th className="px-6 py-4 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {myBookings.map(b => (
                            <tr key={b.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-800">
                                    {services.find(s => s.id === b.serviceId)?.title || 'Unknown Service'}
                                    <div className="text-xs text-slate-400 font-normal mt-0.5">{b.id}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={b.status} />
                                </td>
                                <td className="px-6 py-4">
                                    {b.technicianId ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                                            <span>Tech #{b.technicianId}</span>
                                        </div>
                                    ) : <span className="text-slate-400 italic">Assigning...</span>}
                                </td>
                                <td className="px-6 py-4">
                                    <div>{new Date(b.date).toLocaleDateString()}</div>
                                    <div className="text-xs text-slate-500">{b.timeSlot}</div>
                                </td>
                                <td className="px-6 py-4 text-right font-bold text-slate-700">₹{b.totalAmount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
      )}

      {/* Chat Bot Widget */}
      <div className={`fixed bottom-6 right-6 z-40 flex flex-col items-end`}>
          {chatOpen && (
              <div className="bg-white w-80 h-96 rounded-2xl shadow-2xl border border-slate-200 mb-4 flex flex-col overflow-hidden animate-fade-in-up">
                  <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
                      <span className="font-bold flex items-center gap-2"><i className="fa-solid fa-robot"></i> IT Assistant</span>
                      <button onClick={() => setChatOpen(false)} className="hover:text-blue-200"><i className="fa-solid fa-times"></i></button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
                      {chatMessages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'}`}>
                                  {msg.text}
                              </div>
                          </div>
                      ))}
                  </div>
                  <div className="p-3 border-t bg-white flex gap-2">
                      <input 
                        className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                        placeholder="Type your issue..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <button onClick={handleSendMessage} className="bg-blue-600 text-white rounded-lg w-10 h-10 flex items-center justify-center hover:bg-blue-700">
                          <i className="fa-solid fa-paper-plane"></i>
                      </button>
                  </div>
              </div>
          )}
          <button onClick={() => setChatOpen(!chatOpen)} className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center text-2xl transition-transform hover:scale-110">
              <i className={`fa-solid ${chatOpen ? 'fa-times' : 'fa-comment-dots'}`}></i>
          </button>
      </div>

      {showBookingModal && (
        <BookingWizard service={showBookingModal} onClose={() => setShowBookingModal(null)} />
      )}
    </div>
  );
};

// Sub-components for Customer View
const FilterButton: React.FC<{active: boolean, onClick: () => void, label: string, icon: string}> = ({active, onClick, label, icon}) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-colors ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
    >
        <i className={`fa-solid ${icon}`}></i> {label}
    </button>
);

const StatusBadge: React.FC<{status: BookingStatus}> = ({status}) => {
    const styles = {
        [BookingStatus.REQUESTED]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        [BookingStatus.ASSIGNED]: 'bg-blue-100 text-blue-800 border-blue-200',
        [BookingStatus.IN_PROGRESS]: 'bg-purple-100 text-purple-800 border-purple-200',
        [BookingStatus.COMPLETED]: 'bg-green-100 text-green-800 border-green-200',
        [BookingStatus.CANCELLED]: 'bg-red-100 text-red-800 border-red-200',
        [BookingStatus.DISPUTED]: 'bg-orange-100 text-orange-800 border-orange-200',
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}>
            {status.replace('_', ' ')}
        </span>
    );
};

// Booking Wizard Component
const BookingWizard: React.FC<{service: Service, onClose: () => void}> = ({service, onClose}) => {
    const { createBooking, user } = useContext(AppContext);
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState<Partial<Booking>>({
        urgency: Urgency.STANDARD,
        isRemote: false,
    });
    const [isProcessing, setIsProcessing] = useState(false);

    const handleBook = () => {
        setIsProcessing(true);
        // Simulate payment delay
        setTimeout(() => {
            const newBooking: Booking = {
                id: `b_${Date.now()}`,
                serviceId: service.id,
                customerId: user!.id,
                status: BookingStatus.REQUESTED,
                date: bookingData.date || new Date().toISOString(),
                timeSlot: bookingData.timeSlot || '10:00 AM',
                location: { address: 'Sample Address, Delhi', lat: 28.6, lng: 77.2 }, // Mock
                urgency: bookingData.urgency || Urgency.STANDARD,
                description: bookingData.description || 'No description',
                totalAmount: (service.basePrice * (bookingData.urgency === Urgency.EMERGENCY ? 1.5 : 1)) * 1.05, // +5% mock tax
                isRemote: bookingData.isRemote || false,
                timeline: [{status: BookingStatus.REQUESTED, timestamp: Date.now()}],
                createdAt: Date.now()
            };
            createBooking(newBooking);
            setIsProcessing(false);
            onClose();
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="bg-slate-50 px-6 py-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">Book {service.title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="fa-solid fa-times text-xl"></i></button>
                </div>
                
                <div className="p-6 overflow-y-auto flex-1">
                    {step === 1 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-3">Service Type</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button 
                                        onClick={() => setBookingData({...bookingData, isRemote: false})}
                                        className={`p-4 rounded-xl border-2 text-left flex flex-col gap-2 ${!bookingData.isRemote ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}
                                    >
                                        <i className={`fa-solid fa-house text-2xl ${!bookingData.isRemote ? 'text-blue-600' : 'text-slate-400'}`}></i>
                                        <div>
                                            <div className="font-bold text-slate-800">On-Site Visit</div>
                                            <div className="text-xs text-slate-500">Technician visits your location</div>
                                        </div>
                                    </button>
                                    {service.remoteAvailable ? (
                                        <button 
                                            onClick={() => setBookingData({...bookingData, isRemote: true})}
                                            className={`p-4 rounded-xl border-2 text-left flex flex-col gap-2 ${bookingData.isRemote ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}
                                        >
                                            <i className={`fa-solid fa-desktop text-2xl ${bookingData.isRemote ? 'text-blue-600' : 'text-slate-400'}`}></i>
                                            <div>
                                                <div className="font-bold text-slate-800">Remote Support</div>
                                                <div className="text-xs text-slate-500">Instant online assistance</div>
                                            </div>
                                        </button>
                                    ) : (
                                        <div className="p-4 rounded-xl border-2 border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed">
                                             <i className="fa-solid fa-ban text-2xl text-slate-300 mb-2 block"></i>
                                            <div className="font-bold text-slate-400">Remote Not Available</div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-3">Urgency Level</label>
                                <div className="space-y-3">
                                    {[Urgency.STANDARD, Urgency.URGENT, Urgency.EMERGENCY].map((u) => (
                                        <div key={u} 
                                            onClick={() => setBookingData({...bookingData, urgency: u})}
                                            className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center ${bookingData.urgency === u ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-slate-200'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${bookingData.urgency === u ? 'border-blue-600' : 'border-slate-300'}`}>
                                                    {bookingData.urgency === u && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-800 capitalize">{u.toLowerCase()}</div>
                                                    <div className="text-xs text-slate-500">
                                                        {u === Urgency.STANDARD ? 'Regular scheduling' : 
                                                         u === Urgency.URGENT ? 'Within 4 hours (+20%)' : 'Immediate dispatch (+50%)'}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="font-mono text-sm font-medium">
                                                {u === Urgency.STANDARD ? '₹' + service.basePrice : 
                                                 u === Urgency.URGENT ? '₹' + Math.round(service.basePrice * 1.2) : '₹' + Math.round(service.basePrice * 1.5)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Date & Time</label>
                                <input type="date" className="w-full border rounded-lg p-2.5 mb-2" defaultValue={new Date().toISOString().split('T')[0]} />
                                <div className="flex gap-2 flex-wrap">
                                    {['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'].map(t => (
                                        <button key={t} onClick={() => setBookingData({...bookingData, timeSlot: t})}
                                            className={`px-4 py-2 text-sm rounded-lg border ${bookingData.timeSlot === t ? 'bg-slate-800 text-white' : 'bg-white text-slate-600'}`}>
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                                <div className="relative">
                                    <input type="text" defaultValue="Sector 62, Noida, UP" className="w-full border rounded-lg pl-10 pr-4 py-2.5 bg-slate-50" />
                                    <i className="fa-solid fa-map-marker-alt absolute left-3.5 top-3.5 text-slate-400"></i>
                                </div>
                                <div className="h-32 bg-slate-200 rounded-lg mt-2 flex items-center justify-center text-slate-500 text-sm">
                                    Map Preview (Google Maps Mock)
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Problem Description</label>
                                <textarea 
                                    className="w-full border rounded-lg p-3 h-24 resize-none" 
                                    placeholder="Describe the issue in detail..."
                                    onChange={(e) => setBookingData({...bookingData, description: e.target.value})}
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="text-center py-6">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                                <i className="fa-solid fa-wallet"></i>
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 mb-2">Payment Summary</h4>
                            <p className="text-slate-500 mb-6">Review your order before paying</p>
                            
                            <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Service Fee</span>
                                    <span className="font-medium">₹{service.basePrice}</span>
                                </div>
                                {bookingData.urgency !== Urgency.STANDARD && (
                                    <div className="flex justify-between text-sm text-blue-600">
                                        <span>Urgency Surcharge</span>
                                        <span>+ ₹{Math.round(service.basePrice * (bookingData.urgency === Urgency.EMERGENCY ? 0.5 : 0.2))}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">GST (18%)</span>
                                    <span className="font-medium">₹{Math.round(service.basePrice * 0.18)}</span>
                                </div>
                                <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg text-slate-900">
                                    <span>Total Pay</span>
                                    <span>₹{Math.round((service.basePrice * (bookingData.urgency === Urgency.EMERGENCY ? 1.5 : (bookingData.urgency === Urgency.URGENT ? 1.2 : 1))) * 1.18)}</span>
                                </div>
                            </div>
                            
                            <div className="flex justify-center gap-4">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Razorpay_logo.svg/1200px-Razorpay_logo.svg.png" className="h-6 opacity-60" alt="Razorpay" />
                                <div className="text-xs text-slate-400">Secured by Razorpay</div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t bg-slate-50 flex justify-between">
                    {step > 1 ? (
                        <button onClick={() => setStep(step - 1)} className="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-medium hover:bg-white">Back</button>
                    ) : <div></div>}
                    
                    {step < 3 ? (
                        <button onClick={() => setStep(step + 1)} className="px-6 py-2.5 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800">Next Step</button>
                    ) : (
                        <button 
                            onClick={handleBook} 
                            disabled={isProcessing}
                            className="px-8 py-2.5 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 shadow-lg shadow-green-500/30 flex items-center gap-2"
                        >
                            {isProcessing ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-lock"></i>}
                            Pay & Book
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
