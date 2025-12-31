import React from 'react';
import { Mail, MessageCircle, HelpCircle } from 'lucide-react';

export const ThankYou: React.FC = () => {
  // Generating a QR code for the specific UPI ID and Amount
  const upiId = "7417822622@ptyes";
  const amount = "199";
  const name = "ResumeService";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${upiId}%26pn=${name}%26am=${amount}%26cu=INR`;

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    alert('UPI ID copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
      <div className="max-w-md w-full space-y-6">
        
        {/* Payment Box */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gray-900 p-6 text-center">
            <h2 className="text-xl font-bold text-white">Complete Payment</h2>
            <p className="text-gray-400 text-sm mt-1">Secure one-time payment</p>
          </div>
          
          <div className="p-8 text-center">
            {/* Payment Amount */}
            <div className="mb-8">
              <p className="text-lg font-bold text-gray-900">₹199 (One-time)</p>
            </div>

            {/* Payee Details */}
            <div className="mb-8 space-y-2">
              <p className="text-sm font-medium text-gray-600">Tanishq Tyagi</p>
              <div className="flex items-center justify-center gap-2">
                <p className="text-sm font-medium text-gray-900">UPI ID: {upiId}</p>
                <button
                  onClick={handleCopyUPI}
                  className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white p-2 rounded-xl border border-gray-200 inline-block shadow-sm mb-6">
              <img 
                src={qrUrl} 
                alt="UPI QR Code" 
                className="w-48 h-48 object-contain" 
              />
            </div>
            
            <p className="text-sm font-medium text-gray-800 mb-6 bg-gray-50 py-2 px-4 rounded-lg inline-block">
              Scan with any UPI app<br/>
              <span className="text-gray-500 font-normal text-xs">(GPay, PhonePe, Paytm, BHIM)</span>
            </p>

            <div className="border-t border-gray-100 pt-6">
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Your ATS-optimized resume is being prepared. You will receive it on WhatsApp or email within 24 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Support Box */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-gray-900">Support & Delivery</h3>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            You can contact us here for delivery status, edits, or questions.
          </p>

          <div className="space-y-3">
            <a 
              href="mailto:yashclient.flow@gmail.com"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 group-hover:text-blue-600">
                <Mail className="w-4 h-4" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Email Us</p>
                <p className="text-gray-500">yashclient.flow@gmail.com</p>
              </div>
            </a>

            <a 
              href="https://whatsapp.com/channel/0029VbASdkj90x2rc9CPHM27"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 group-hover:text-green-600">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">WhatsApp Group</p>
                <p className="text-gray-500">Join for updates & support</p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
