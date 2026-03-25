import { useState, useEffect } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        const now = new Date();
        const upcomingEvents = data.filter(event => {
          try {
            const eventDate = new Date(`${event.date}T${event.time}`);
            return eventDate > now;
          } catch {
            return true; // fallback to showing it if date parsing fails
          }
        });
        setEvents(upcomingEvents);
      } catch (error) {
        toast.error('Failed to load events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-12 border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">All Events</h1>
          <p className="text-slate-400 text-lg">Browse our full catalog of upcoming experiences.</p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="h-[450px] bg-slate-800/50 animate-pulse rounded-3xl border border-slate-700/50 shadow-lg"></div>
             ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-24 bg-slate-800/30 rounded-3xl border border-slate-700 border-dashed max-w-3xl mx-auto">
            <p className="text-2xl font-medium text-slate-400 mb-2">No Events Found</p>
            <p className="text-slate-500">There are currently no events scheduled on the platform.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            {events.map((event) => (
              <Link to={`/event/${event._id}`} key={event._id} className="group relative bg-[#131d33] rounded-3xl overflow-hidden border border-slate-700/50 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
                
                <div className="h-64 overflow-hidden relative shrink-0">
                  <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
                    <span className="font-bold text-emerald-400">₹{event.price}</span>
                  </div>
                  {event.image ? (
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop" }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
                      <span className="text-slate-500 text-lg font-medium tracking-widest uppercase truncate px-4">{event.title}</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#131d33] via-transparent to-transparent"></div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-white mb-6 line-clamp-2 leading-tight group-hover:text-emerald-400 transition-colors">{event.title}</h2>
                  <div className="space-y-4 mb-8 flex-grow">
                    <div className="flex items-start text-slate-300">
                      <Calendar size={20} className="mr-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-[15px] leading-snug">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-start text-slate-300">
                      <Clock size={20} className="mr-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-[15px] leading-snug">{event.time}</span>
                    </div>
                    <div className="flex items-start text-slate-300">
                      <MapPin size={20} className="mr-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-[15px] leading-snug line-clamp-2">{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-700/50 flex justify-between items-center mt-auto">
                    <span className="text-[15px] font-medium text-slate-400">
                      <span className="text-white font-bold">{event.availableTickets}</span> spots left
                    </span>
                    <span className="text-[15px] font-bold text-emerald-400 flex items-center group-hover:translate-x-2 transition-transform">
                      Get Tickets <span className="ml-1 text-lg">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
