import React, { useState } from 'react';
import { CreditCard, CheckCircle, XCircle, X } from 'lucide-react';

const MockPaymentModal = ({ isOpen, onClose, amount, onSuccess }) => {
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, processing, success, fail

  if (!isOpen) return null;

  const handlePay = () => {
    setProcessing(true);
    setStatus('processing');
    
    // Simulate network delay for payment processing
    setTimeout(() => {
      setProcessing(false);
      setStatus('success');
      
      // Auto close and trigger success after short delay
      setTimeout(() => {
        onSuccess({
          razorpay_order_id: `mock_order_${Date.now()}`,
          razorpay_payment_id: `mock_pay_${Date.now()}`,
          razorpay_signature: `mock_signature_valid`
        });
      }, 1000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
          <div className="flex items-center text-white font-bold text-lg">
            <CreditCard className="mr-2 text-blue-400" /> Secure Checkout
          </div>
          {!processing && status !== 'success' && (
            <button onClick={onClose} className="text-slate-400 hover:text-white transition">
              <X size={20} />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          {status === 'idle' && (
            <div className="animate-fade-in">
              <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 p-3 rounded-lg text-sm mb-6 text-center">
                This is a secure <b>Mock Payment Gateway</b>. No real money will be deducted.
              </div>
              
              <div className="mb-6">
                <p className="text-slate-400 text-sm mb-1">Amount to Pay</p>
                <p className="text-3xl font-bold text-white tracking-wide">₹{amount}</p>
              </div>

              <div className="space-y-4 mb-6 relative opacity-70 cursor-not-allowed">
                <div className="absolute inset-0 z-10"></div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-1 block">Card Number</label>
                  <input type="text" value="xxxx xxxx xxxx 4242" readOnly className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-300 focus:outline-none" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-slate-300 mb-1 block">Expiry</label>
                    <input type="text" value="12/26" readOnly className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-300 focus:outline-none" />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium text-slate-300 mb-1 block">CVV</label>
                    <input type="text" value="***" readOnly className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-300 focus:outline-none" />
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePay}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl transition shadow-lg shadow-blue-500/20"
              >
                Pay ₹{amount} Now
              </button>
            </div>
          )}

          {status === 'processing' && (
            <div className="py-12 flex flex-col items-center justify-center animate-fade-in">
              <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin mb-6"></div>
              <h3 className="text-xl font-bold text-white mb-2">Processing Payment...</h3>
              <p className="text-slate-400 text-sm text-center">Please do not close this window or press back.</p>
            </div>
          )}

          {status === 'success' && (
            <div className="py-10 flex flex-col items-center justify-center animate-fade-in">
              <CheckCircle size={80} className="text-emerald-500 mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              <h3 className="text-2xl font-bold text-white mb-2">Payment Successful!</h3>
              <p className="text-emerald-400 font-medium">Redirecting to your tickets...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MockPaymentModal;
