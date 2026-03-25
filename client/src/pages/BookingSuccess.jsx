import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { ticket } = location.state || {};

  if (!ticket) {
    return (
      <div className="pt-32 text-center text-slate-300">
        <h2 className="text-xl">Booking details not found in session.</h2>
        <Link to="/my-tickets" className="text-blue-400 hover:text-blue-300 underline mt-4 inline-block font-medium">Go to My Bookings</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in w-full max-w-4xl mx-auto px-4 pt-10 pb-20 flex justify-center">
      <div className="glass-dark rounded-3xl overflow-hidden border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)] flex flex-col md:flex-row w-full relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
        
        <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-center">
          <div className="flex items-center text-emerald-400 mb-6">
            <CheckCircle size={48} className="mr-4 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
            <div>
              <h1 className="text-3xl font-extrabold text-white leading-tight">Booking Successful!</h1>
              <p className="text-emerald-400/80 font-medium">Payment Verified: #{ticket.razorpayPaymentId || ticket.paymentId || ticket._id.substring(0,8)}</p>
            </div>
          </div>
          
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 mb-8 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-4 tracking-wide border-b border-slate-700/50 pb-2">Ticket Details</h2>
            <div className="grid grid-cols-2 gap-y-5 gap-x-8">
               <div>
                 <p className="text-sm text-slate-400 mb-1">Quantity</p>
                 <p className="font-semibold text-white">{ticket.quantity} Ticket(s)</p>
               </div>
               {ticket.seats && ticket.seats.length > 0 && (
                 <div>
                   <p className="text-sm text-slate-400 mb-1">Seats</p>
                   <p className="font-semibold text-emerald-400">{ticket.seats.join(', ')}</p>
                 </div>
               )}
               <div>
                 <p className="text-sm text-slate-400 mb-1">Total Paid</p>
                 <p className="font-semibold text-white">₹{ticket.totalAmount || ticket.purchasePrice}</p>
               </div>
               <div>
                 <p className="text-sm text-slate-400 mb-1">Booking ID</p>
                 <p className="font-bold font-mono text-xs text-slate-300 bg-slate-900 border border-slate-700 px-2 py-1 rounded inline-block">{ticket._id.substring(0,8).toUpperCase()}</p>
               </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <button onClick={() => navigate('/my-tickets')} className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-blue-500/25">
               View My Bookings
             </button>
             <button onClick={() => window.print()} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold py-3 px-6 rounded-xl transition flex items-center justify-center hover:shadow-lg">
               <Download size={18} className="mr-2" /> Download PDF
             </button>
          </div>
        </div>

        <div className="md:w-1/3 bg-white p-8 flex flex-col items-center justify-center text-slate-900 border-l border-dashed border-slate-300 relative print:bg-white print:border-none">
          <div className="hidden md:block absolute -left-4 top-1/2 -mt-4 w-8 h-8 bg-slate-900 rounded-full border-r border-emerald-500/30 print:hidden"></div>
          
          <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-6 text-center">Scan at Venue</p>
          <QRCodeSVG value={ticket.qrData} size={180} className="shadow-xl p-2 rounded-xl bg-white border border-slate-200" />
          <p className="mt-8 text-center text-sm font-bold text-slate-600 bg-slate-100 px-4 py-1.5 rounded-full border border-slate-200">Valid for {ticket.quantity} Entry</p>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
