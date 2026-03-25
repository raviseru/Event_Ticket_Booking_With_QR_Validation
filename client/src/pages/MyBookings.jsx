import { useState, useEffect } from 'react';
import api from '../api';
import { QRCodeSVG } from 'qrcode.react';
import { Calendar, MapPin, Ticket } from 'lucide-react';

const MyBookings = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const { data } = await api.get('/tickets/my-tickets');
        setTickets(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const handleCancelTicket = async (ticketId) => {
    if (!window.confirm("Are you sure you want to cancel this ticket? This action cannot be undone.")) return;
    
    try {
      await api.delete(`/tickets/cancel/${ticketId}`);
      setTickets(tickets.map(t => t._id === ticketId ? { ...t, status: 'cancelled' } : t));
      alert("Ticket cancelled successfully!");
    } catch (error) {
      console.error("Cancellation failed:", error);
      alert(error.response?.data?.message || "Failed to cancel ticket");
    }
  };

  const isEventCompleted = (dateStr, timeStr) => {
    if (!dateStr) return false;
    const eventDateTime = new Date(`${dateStr}T${timeStr || '00:00'}`);
    return eventDateTime < new Date();
  };

  if (loading) return <div className="text-center pt-20">Loading your tickets...</div>;

  return (
    <div className="animate-fade-in w-full max-w-6xl mx-auto px-4">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">My Bookings</h1>
        <p className="text-slate-400">Scan these QR codes at the event entrance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {tickets.map((ticket) => {
          const completed = isEventCompleted(ticket.eventId?.date, ticket.eventId?.time);
          
          return (
          <div key={ticket._id} className="glass-dark rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl flex flex-col sm:flex-row relative">
            
            <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-blue-400 to-purple-500"></div>
            
            <div className="p-6 sm:w-2/3 flex flex-col justify-between z-10">
              <div>
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 mb-4 border border-blue-500/20">
                  <Ticket size={12} className="mr-1" />
                  Booking #{ticket._id.substring(0, 8).toUpperCase()}
                </div>
                <h2 className="text-2xl font-bold text-white mb-3 leading-tight">{ticket.eventId?.title || 'Unknown Event'}</h2>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-slate-300 text-sm">
                    <Calendar size={16} className="mr-2 text-slate-400" />
                    <span>{ticket.eventId?.date ? new Date(ticket.eventId.date).toLocaleDateString() : 'TBA'} at {ticket.eventId?.time || 'TBA'}</span>
                  </div>
                  <div className="flex items-center text-slate-300 text-sm">
                    <MapPin size={16} className="mr-2 text-slate-400" />
                    <span>{ticket.eventId?.location || 'TBA'}</span>
                  </div>
                  <div className="flex items-start text-slate-300 text-sm mt-4">
                    <div className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded mr-3 font-bold border border-emerald-500/30">
                      {ticket.quantity} {ticket.quantity === 1 ? 'Ticket' : 'Tickets'}
                    </div>
                    {ticket.seats && ticket.seats.length > 0 && (
                      <div className="flex flex-col">
                        <span className="text-slate-400 font-medium text-xs uppercase tracking-wider mb-1">Seats</span>
                        <span className="font-semibold text-white tracking-wide">{ticket.seats.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                  ticket.status === 'cancelled'
                    ? 'bg-red-500/10 text-red-500 border-red-500/20'
                    : ticket.isUsed 
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' 
                      : completed
                        ? 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                }`}>
                  {ticket.status === 'cancelled' ? 'Cancelled' : ticket.isUsed ? 'Used / Scanned' : completed ? 'Unused' : 'Valid Entry'}
                </span>

                {ticket.status !== 'cancelled' && !ticket.isUsed && !completed && (
                  <button 
                    onClick={() => handleCancelTicket(ticket._id)}
                    className="flex items-center text-sm font-medium text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full hover:bg-red-500/20 transition-colors"
                  >
                    Cancel Ticket
                  </button>
                )}
              </div>
            </div>

            <div className="sm:w-1/3 bg-slate-800/80 p-6 flex flex-col items-center justify-center border-t md:border-t-0 sm:border-l border-slate-700/50 border-dashed relative">
              <div className="hidden sm:block absolute -left-3 top-1/2 -mt-3 w-6 h-6 bg-slate-900 rounded-full"></div>
              
              <div className="bg-white p-3 rounded-xl shadow-lg relative z-20 transition-transform hover:scale-105">
                <QRCodeSVG value={ticket.qrData} size={130} />
              </div>
              <p className="mt-4 text-xs tracking-widest text-slate-400 uppercase font-bold text-center">Scan at Gate</p>
              <p className="text-[10px] text-slate-500 mt-1">Admits {ticket.quantity}</p>
            </div>
          </div>
          );
        })}
        {tickets.length === 0 && (
           <div className="col-span-full py-20 text-center text-slate-400 glass-dark rounded-2xl border border-slate-700/50">
             You haven't booked any tickets yet. <br/>
             <a href="/" className="text-blue-400 hover:underline mt-2 inline-block">Browse Events</a>
           </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
