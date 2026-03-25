import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Calendar, MapPin, Clock, CreditCard, Ticket as TicketIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import MockPaymentModal from '../components/MockPaymentModal';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const quantity = selectedSeats.length;
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data);
      } catch (error) {
        toast.error('Failed to load event details');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleBookTickets = async () => {
    if (!user) {
      toast.info('Please log in to book a ticket');
      navigate('/login');
      return;
    }

    if (quantity === 0) {
      toast.error('Please select at least one seat');
      return;
    }

    setBooking(true);
    try {
      const { data } = await api.post('/payments/create-order', {
        eventId: id,
        seats: selectedSeats
      });

      setPaymentData({
        amount: data.event.price * quantity,
        orderId: data.order.id
      });
      setShowPaymentModal(true);
      setBooking(false);

    } catch (error) {
      console.error("Payment Error:", error);
      toast.error(error.response?.data?.message || "Unable to start payment");
      setBooking(false);
    }
  };

  const handleMockSuccess = async (response) => {
    setShowPaymentModal(false);
    setBooking(true);
    try {
      const verifyRes = await api.post('/payments/verify-payment', {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
        eventId: id,
        seats: selectedSeats
      });

      if (verifyRes.data.success) {
        toast.success("Payment successful! Ticket booked.");
        navigate('/booking-success', { state: { ticket: verifyRes.data.ticket } });
      }
    } catch (err) {
      console.error("Verification failed", err);
      toast.error(err.response?.data?.message || "Payment verification failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="text-center pt-20">Loading event details...</div>;
  if (!event) return <div className="text-center pt-20">Event not found</div>;

  const totalSeats = event.availableTickets + (event.bookedSeats?.length || 0);
  const COLS_PER_ROW = 20;
  const numRows = Math.ceil(totalSeats / COLS_PER_ROW);

  const getRowLetter = (index) => {
    let letter = '';
    let temp = index;
    while (temp >= 0) {
      letter = String.fromCharCode(65 + (temp % 26)) + letter;
      temp = Math.floor(temp / 26) - 1;
    }
    return letter;
  };

  const rows = Array.from({ length: numRows }, (_, i) => getRowLetter(i));
  const cols = Array.from({ length: COLS_PER_ROW }, (_, i) => i + 1);

  const toggleSeat = (seatId) => {
    if (event.bookedSeats?.includes(seatId)) return;
    setSelectedSeats(prev => 
      prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
    );
  };

  return (
    <div className="animate-fade-in max-w-7xl mx-auto pt-8 px-4 w-full pb-20">
      <div className="glass-dark rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl flex flex-col w-full">
        
        <div className="flex flex-col md:flex-row w-full">
          <div className="md:w-1/2 relative min-h-[300px] bg-slate-800">
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover absolute inset-0" />
          ) : (
            <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/30 flex items-center justify-center">
              <TicketIcon size={80} className="text-white/20" />
            </div>
          )}
          <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full text-xl font-bold text-white border border-white/20">
            ₹{event.price}
          </div>
        </div>

        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight">{event.title}</h1>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed whitespace-pre-wrap">{event.description}</p>
          
          <div className="space-y-4 mb-10">
            <div className="flex items-center text-slate-300">
              <div className="bg-blue-500/20 p-3 rounded-xl mr-4">
                <Calendar className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Date</p>
                <p className="font-semibold text-white">{new Date(event.date).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex items-center text-slate-300">
              <div className="bg-emerald-500/20 p-3 rounded-xl mr-4">
                <Clock className="text-emerald-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Time</p>
                <p className="font-semibold text-white">{event.time}</p>
              </div>
            </div>

            <div className="flex items-center text-slate-300">
              <div className="bg-purple-500/20 p-3 rounded-xl mr-4">
                <MapPin className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Location</p>
                <p className="font-semibold text-white">{event.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-400">{event.availableTickets} tickets remaining</span>
            </div>
            {quantity > 0 && (
              <div className="flex justify-between items-center mb-4 text-emerald-400 font-bold">
                <span>Selected Seats ({quantity}):</span>
                <span>{selectedSeats.join(', ')}</span>
              </div>
            )}
            {quantity > 0 && (
              <div className="flex justify-between items-center mb-4 text-emerald-400 font-bold text-xl">
                <span>Total:</span>
                <span>₹{(event.price * quantity).toFixed(2)}</span>
              </div>
            )}
            
              <button 
                onClick={handleBookTickets}
                disabled={booking || quantity === 0}
                className="w-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {booking ? 'Initializing Payment...' : quantity > 0 ? (
                  <>
                    <CreditCard className="mr-2" size={20} />
                    Book & Pay
                  </>
                ) : 'Select Seats to Book'}
              </button>
          </div>
        </div>
        </div>

        {/* Seat Map Section */}
        <div className="border-t border-slate-700/50 p-8 md:p-12 bg-[#0b1121]">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Select Your Seats</h2>
          <div className="bg-slate-900 rounded-2xl p-8 border border-slate-700/50 shadow-inner flex flex-col items-center">
            <div className="w-[80%] max-w-2xl h-12 bg-gradient-to-b from-blue-500/20 to-transparent mx-auto rounded-t-3xl border-t-2 border-blue-500/50 mb-12 flex items-center justify-center">
              <span className="text-blue-400 font-medium tracking-widest uppercase text-sm drop-shadow-md">Screen / Stage</span>
            </div>
            
            <div className="flex flex-col gap-3 min-w-max items-center">
              {rows.map((row, rowIndex) => (
                <div key={row} className="flex gap-3 items-center">
                  <span className="w-6 text-slate-500 font-bold text-sm">{row}</span>
                  <div className="flex gap-2 relative">
                    {cols.map((col, index) => {
                      const seatIndex = rowIndex * COLS_PER_ROW + index;
                      if (seatIndex >= totalSeats) return <div key={`empty-${col}`} className="w-10 h-10" />;
                      
                      const seatId = `${row}${col}`;
                      const isBooked = event.bookedSeats?.includes(seatId);
                      const isSelected = selectedSeats.includes(seatId);
                      
                      return (
                        <div key={seatId} className="flex">
                          {/* Add an aisle after 5 and 15 seats for a 5-10-5 theater layout */}
                          {(index === 5 || index === 15) && <div className="w-10 block" />}
                          <button
                            disabled={isBooked}
                            onClick={() => toggleSeat(seatId)}
                            title={isBooked ? 'Booked' : `Seat ${seatId}`}
                            className={`w-10 h-10 rounded-t-xl rounded-b-md text-xs font-bold transition-all duration-300 flex items-center justify-center
                              ${isBooked ? 'bg-slate-800 text-slate-600 cursor-not-allowed border-b-2 border-slate-700/50 opacity-60' 
                              : isSelected ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] border-b-4 border-emerald-700 -translate-y-1' 
                              : 'bg-slate-700 text-slate-300 hover:bg-blue-500 hover:text-white border-b-4 border-slate-900 border-opacity-50 hover:border-blue-700 hover:-translate-y-1 hover:shadow-lg'}`}
                          >
                            {col}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <span className="w-6 text-slate-500 font-bold text-sm text-right">{row}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-slate-700 border-b-2 border-slate-900"></div><span className="text-slate-300 font-medium">Available</span></div>
              <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-emerald-500 border-b-2 border-emerald-700"></div><span className="text-slate-300 font-medium">Selected</span></div>
              <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-slate-800 border-b-2 border-slate-700/50 opacity-60"></div><span className="text-slate-400 font-medium">Booked</span></div>
            </div>
          </div>
        </div>

      </div>
      
      <MockPaymentModal 
        isOpen={showPaymentModal} 
        onClose={() => setShowPaymentModal(false)}
        amount={paymentData?.amount}
        onSuccess={handleMockSuccess}
      />
    </div>
  );
};

export default EventDetails;
