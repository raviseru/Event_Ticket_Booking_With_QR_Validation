import { useState, useEffect, useRef } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { ScanLine, CheckCircle2, XCircle, Camera } from 'lucide-react';
import QrScanner from 'qr-scanner';

const Scanner = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [manualCode, setManualCode] = useState('');
  const [cameraStarted, setCameraStarted] = useState(false);
  const [qrScanner, setQrScanner] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (cameraStarted && videoRef.current && !qrScanner) {
      const scanner = new QrScanner(
        videoRef.current,
        (result) => {
          if (result.data) {
            scanner.pause();
            validateTicket(result.data, scanner);
          }
        },
        { 
          returnDetailedScanResult: true,
          highlightScanRegion: true,
          highlightCodeOutline: true,
          maxScansPerSecond: 2
        }
      );
      
      scanner.start().catch((err) => {
        console.error("Error starting camera: ", err);
        toast.error("Failed to start camera feed. Check permissions.");
        setCameraStarted(false);
      });
      
      setQrScanner(scanner);
    }
  }, [cameraStarted]);

  useEffect(() => {
    return () => {
      if (qrScanner) {
        qrScanner.destroy();
      }
    };
  }, [qrScanner]);

  const validateTicket = async (qrData, scannerInstance = null) => {
    if (!qrData.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const { data } = await api.post('/tickets/validate', { qrData: qrData.trim() });
      toast.success(data.message);
      setResult({ success: true, message: data.message, ticket: data.ticket });
      setManualCode('');
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Validation failed';
      toast.error(errorMsg);
      setResult({ success: false, message: errorMsg });
    } finally {
      setLoading(false);
      
      // Auto resume scanner after 3 seconds for the next person
      if (scannerInstance) {
        setTimeout(() => {
           scannerInstance.start();
        }, 3000);
      }
    }
  };

  const handleManualScan = (e) => {
    e.preventDefault();
    validateTicket(manualCode);
  };

  return (
    <div className="animate-fade-in max-w-3xl mx-auto pt-10 px-4 pb-20">
      <div className="glass-dark rounded-3xl p-8 border border-slate-700/50 shadow-2xl relative overflow-hidden text-center">
        
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"></div>

        <div className="inline-flex items-center justify-center p-4 bg-slate-800 rounded-full mb-6 border border-slate-700">
          <Camera size={48} className="text-emerald-400" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Live Camera Scanner</h1>
        <p className="text-slate-400 mb-8">Point your device camera directly at the ticket's QR code.</p>

        <div className="max-w-lg mx-auto space-y-8">
          {/* CAMERA FEED */}
          <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-inner border border-slate-700 p-4 min-h-[300px] flex flex-col justify-center items-center relative">
             {!cameraStarted ? (
               <div className="text-center p-6">
                 <Camera size={48} className="mx-auto mb-4 text-slate-500" />
                 <p className="text-slate-400 mb-4 text-sm">Click below to activate the camera viewfinder.</p>
                 <button onClick={() => setCameraStarted(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-2 rounded-xl transition shadow-lg">
                   Start Scanner
                 </button>
               </div>
             ) : (
               <video ref={videoRef} className="w-full h-full object-cover rounded-xl"></video>
             )}
          </div>

          <div className="space-y-6">
            {/* Validation Result display */}
            {result && (
              <div className={`p-6 rounded-2xl border text-left animate-fade-in ${result.success ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                <div className="flex items-start space-x-4">
                  {result.success ? (
                    <CheckCircle2 size={32} className="text-emerald-400 shrink-0 mt-1" />
                  ) : (
                    <XCircle size={32} className="text-red-400 shrink-0 mt-1" />
                  )}
                  
                  <div className="flex-1 w-full">
                    <h3 className={`text-xl font-bold ${result.success ? 'text-emerald-400' : 'text-red-400'}`}>
                      {result.success ? 'Access Granted' : 'Access Denied'}
                    </h3>
                    <p className="text-slate-300 mt-1">{result.message}</p>
                    
                    {result.success && result.ticket && (
                      <div className="mt-4 bg-slate-900/50 p-4 rounded-xl text-sm text-slate-300 border border-slate-700/50 w-full overflow-hidden">
                        <div className="grid grid-cols-[80px_1fr] gap-2">
                          <span className="text-slate-500">Event:</span>
                          <span className="font-semibold text-white truncate text-ellipsis w-full block">{result.ticket.eventId?.title}</span>
                          
                          <span className="text-slate-500">Attendee:</span>
                          <span className="font-semibold text-white truncate text-ellipsis w-full block">{result.ticket.userId?.name}</span>
                          
                          <span className="text-slate-500">Ticket ID:</span>
                          <span className="font-mono text-white text-xs mt-1 truncate text-ellipsis w-full block">{result.ticket._id}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            {!result && !loading && (
               <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl text-slate-400 text-center flex flex-col items-center justify-center">
                 <ScanLine size={48} className="mb-4 opacity-50 text-slate-500" />
                 Ready to scan ticket...
               </div>
            )}
            {loading && (
               <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl text-emerald-400 text-center animate-pulse">
                 Validating ticket on the server...
               </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
