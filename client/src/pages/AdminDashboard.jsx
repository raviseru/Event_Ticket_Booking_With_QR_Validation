import { useState, useEffect } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { Plus, Trash2, Users, Ticket, DollarSign } from 'lucide-react';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageMode, setImageMode] = useState('upload'); // 'upload' or 'url'

  const [newEvent, setNewEvent] = useState({
    title: '', description: '', date: '', time: '18:00', location: '', price: '', availableTickets: 100, image: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, ticketsRes] = await Promise.all([
        api.get('/events'),
        api.get('/tickets')
      ]);
      setEvents(eventsRes.data);
      setTickets(ticketsRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/events/add', newEvent);
      toast.success('Event created successfully');
      setNewEvent({ title: '', description: '', date: '', time: '18:00', location: '', price: '', availableTickets: 100, image: '' });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create event');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await api.delete(`/events/${id}`);
        toast.success('Event deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete event');
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image must be less than 10MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewEvent({ ...newEvent, image: reader.result }); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <div className="text-center pt-20">Loading dashboard...</div>;

  const validTickets = tickets.filter(t => t.status !== "cancelled");
  const totalRevenue = validTickets.reduce((acc, ticket) => acc + (ticket.purchasePrice || ticket.eventId?.price || 0), 0);
  const totalTicketsSold = validTickets.reduce((acc, ticket) => acc + (ticket.quantity || 1), 0);
  const usedTickets = validTickets.filter(t => t.isUsed).reduce((acc, ticket) => acc + (ticket.quantity || 1), 0);

  return (
    <div className="animate-fade-in space-y-8 w-full">
      <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-dark p-6 rounded-2xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-blue-500/20 rounded-xl text-blue-400"><Ticket size={32} /></div>
          <div>
            <p className="text-slate-400 text-sm">Total Tickets Sold</p>
            <p className="text-3xl font-bold text-white">{totalTicketsSold}</p>
          </div>
        </div>
        <div className="glass-dark p-6 rounded-2xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-emerald-500/20 rounded-xl text-emerald-400"><DollarSign size={32} /></div>
          <div>
            <p className="text-slate-400 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold text-white">₹{totalRevenue}</p>
          </div>
        </div>
        <div className="glass-dark p-6 rounded-2xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-purple-500/20 rounded-xl text-purple-400"><Users size={32} /></div>
          <div>
            <p className="text-slate-400 text-sm">Tickets Scanned/Used</p>
            <p className="text-3xl font-bold text-white">{usedTickets} / {totalTicketsSold}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-dark p-6 rounded-2xl border border-slate-700/50 lg:col-span-1 h-fit">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center"><Plus className="mr-2 text-blue-400" /> Create Event</h2>
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <input type="text" placeholder="Event Title" required value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
            <textarea placeholder="Description" required value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" rows="3"></textarea>
            <div className="grid grid-cols-2 gap-4">
              <input type="date" required value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
              <input type="time" required value={newEvent.time} onChange={e => setNewEvent({...newEvent, time: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
            </div>
            <input type="text" placeholder="Location" required value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Price (₹)" required value={newEvent.price} onChange={e => setNewEvent({...newEvent, price: Number(e.target.value)})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
              <input type="number" placeholder="Total Tickets" required min="100" max="1000" value={newEvent.availableTickets} onChange={e => setNewEvent({...newEvent, availableTickets: Number(e.target.value)})} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
            </div>
            
            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-400">Event Image</label>
              
              <div className="flex bg-slate-800 rounded-lg p-1 w-full mb-2 border border-slate-700">
                <button type="button" onClick={() => setImageMode('upload')} className={`flex-1 text-sm py-1.5 rounded-md transition ${imageMode === 'upload' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}>Upload File (Max 10MB)</button>
                <button type="button" onClick={() => setImageMode('url')} className={`flex-1 text-sm py-1.5 rounded-md transition ${imageMode === 'url' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}>Provide Image URL</button>
              </div>

              {imageMode === 'upload' ? (
                <div className="flex items-center space-x-4">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/20 file:text-blue-400 hover:file:bg-blue-500/30 transition border border-slate-600 rounded-lg bg-slate-800" />
                  {newEvent.image && newEvent.image.startsWith('data:image') && <img src={newEvent.image} alt="Preview" className="h-10 w-10 rounded object-cover border border-slate-600" />}
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <input type="url" placeholder="https://example.com/image.jpg" value={newEvent.image && !newEvent.image.startsWith('data:image') ? newEvent.image : ''} onChange={(e) => setNewEvent({ ...newEvent, image: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white" />
                  {newEvent.image && !newEvent.image.startsWith('data:image') && <img src={newEvent.image} alt="Preview" className="h-10 w-10 rounded object-cover border border-slate-600" onError={(e) => e.target.style.display='none'} onLoad={(e) => e.target.style.display='block'} />}
                </div>
              )}
            </div>
            
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition mt-4 shadow-lg shadow-blue-500/20">Create Event</button>
          </form>
        </div>

        <div className="glass-dark p-6 rounded-2xl border border-slate-700/50 lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-6">Manage Events</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Title</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Tickets Left</th>
                  <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event._id} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition">
                    <td className="px-4 py-4 font-medium text-white">{event.title}</td>
                    <td className="px-4 py-4">{new Date(event.date).toLocaleDateString()}</td>
                    <td className="px-4 py-4">₹{event.price}</td>
                    <td className="px-4 py-4">{event.availableTickets}</td>
                    <td className="px-4 py-4 text-right">
                      <button onClick={() => handleDeleteEvent(event._id)} className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-500/10 transition">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {events.length === 0 && (
                  <tr><td colSpan="5" className="text-center py-8 text-slate-500">No events found. Create one.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
