import { Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Zap, Ticket } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  if (user) {
    if (user.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/events" replace />;
  }
  return (
    <div className="min-h-screen bg-[#0f172a]">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop" 
            alt="Concert Crowd" 
            className="w-full h-full object-cover opacity-30 filter blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-[#0f172a]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md">
             <span className="text-emerald-400 font-medium text-sm tracking-wide uppercase">The Future of Ticketing</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Unforgettable <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Experiences</span><br/> Start Here.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover thousands of live events, secure your spot instantly, and breeze through the gates using our 100% digital, fraud-proof QR smart tickets.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/events" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg shadow-emerald-500/30 text-lg">
              Browse Events
            </Link>
            <Link to="/register" className="glass hover:bg-white/10 text-white font-bold px-8 py-4 rounded-xl transition text-lg border border-slate-700">
              Create an Account
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative z-10 border-y border-slate-800 bg-[#0b1121]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose SmartTix?</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg">We've eliminated the friction from attending your favorite shows so you can focus entirely on making memories.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-700/50 hover:border-emerald-500/30 hover:-translate-y-2 transition duration-300 shadow-xl">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20 shadow-inner">
                <Ticket className="text-emerald-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-wide">Instant Digital Delivery</h3>
              <p className="text-slate-400 leading-relaxed">No more waiting for the mail or standing at Will Call. Your tickets are instantly available on your dashboard the second you book.</p>
            </div>
            
            <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-700/50 hover:border-blue-500/30 hover:-translate-y-2 transition duration-300 shadow-xl">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 shadow-inner">
                <ShieldCheck className="text-blue-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-wide">Fraud-Proof QR Security</h3>
              <p className="text-slate-400 leading-relaxed">Our advanced cryptographic QR scanning system totally eliminates duplicate entries, counterfeits, and scalping headaches.</p>
            </div>
            
            <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-700/50 hover:border-purple-500/30 hover:-translate-y-2 transition duration-300 shadow-xl">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20 shadow-inner">
                <Zap className="text-purple-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-wide">Lightning Fast Checkout</h3>
              <p className="text-slate-400 leading-relaxed">Secure your highly sought-after tickets in less than 3 clicks with our optimized and responsive transaction flow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="text-3xl font-black text-white tracking-widest uppercase mb-6 flex justify-center items-center">
            <Ticket className="text-emerald-500 mr-2" size={32} />
            Smart<span className="text-emerald-500">Tix</span>
          </div>
          <p className="text-slate-500 mb-10 max-w-lg mx-auto text-lg leading-relaxed">The secure, lightning-fast platform engineered to connect passionate fans with unforgettable experiences worldwide.</p>
          <div className="flex justify-center space-x-6 mb-10 text-slate-400">
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Admin Docs</a>
          </div>
          <p className="text-slate-600">© {new Date().getFullYear()} SmartTix. Engineered for performance.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
