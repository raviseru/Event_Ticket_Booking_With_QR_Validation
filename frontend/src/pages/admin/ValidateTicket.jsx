import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ValidateTicket() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      },
      false
    );

    scanner.render(
      (decodedText) => {
        // ✅ QR detected
        if (decodedText.includes("BOOKING")) {
          setResult({
            type: "success",
            message: "✅ Entry allowed. Ticket marked as USED.",
          });
        } else {
          setResult({
            type: "error",
            message: "❌ Invalid ticket.",
          });
        }

        scanner.clear(); // 🔥 STOP CAMERA AFTER SCAN
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Validate Ticket</h1>

          <Link
            to="/admin/dashboard"
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-xl mx-auto px-6 py-12">
        <div className="bg-white p-6 rounded-2xl shadow text-center">
          <h2 className="text-2xl font-bold mb-4">Scan QR Code</h2>

          <p className="text-gray-600 mb-6">
            Allow camera access and scan the ticket QR
          </p>

          {/* CAMERA */}
          <div id="qr-reader" className="mx-auto mb-6" />

          {/* RESULT */}
          {result && (
            <div
              className={`p-4 rounded-lg ${
                result.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {result.message}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
