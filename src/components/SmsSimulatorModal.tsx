import { useState } from 'react';
import { X, Phone, Send, Info } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SmsSimulatorModal({ isOpen, onClose }: Props) {
  const [phone, setPhone] = useState('01712345678');
  const [message, setMessage] = useState('SOS WATER 23.8595 90.2640 Trapped on 2nd floor, need water - Savar');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async () => {
    setIsLoading(true);
    setResponse(null);
    try {
      const res = await fetch('/api/sms-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message, sender: phone }),
      });
      const data = await res.text();
      setResponse(data);
    } catch (e) {
      setResponse('Error sending SMS: ' + e);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999]">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold flex items-center"><Phone className="mr-2"/> Offline SMS Simulator</h2>
          <button onClick={onClose}><X/></button>
        </div>

        <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full border p-2 mb-2 rounded" placeholder="Sender Phone" />
        <textarea value={message} onChange={e => setMessage(e.target.value)} className="w-full border p-2 mb-2 rounded" rows={3} placeholder="SMS Content" />

        <div className="flex gap-2 mb-4">
            <button onClick={() => setMessage("SOS WATER 23.8595 90.2640 Trapped on 2nd floor, need water - Savar")} className="text-xs bg-gray-100 px-2 py-1 rounded">Sample SOS</button>
            <button onClick={() => setMessage("OFFER POWER_BANK 23.8540 90.2690 5 charged power banks at Radio Colony")} className="text-xs bg-gray-100 px-2 py-1 rounded">Sample Offer</button>
        </div>

        <button onClick={handleSend} disabled={isLoading} className="w-full bg-green-600 text-white py-2 rounded font-bold">
          {isLoading ? 'Sending...' : 'Send SMS'}
        </button>

        {response && (
            <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-500 text-blue-900 rounded">
                <strong>Reply:</strong> {response}
            </div>
        )}

        <div className="mt-6 border-t pt-4">
            <h3 className="font-bold flex items-center"><Info className="mr-2 h-4 w-4"/> Connect Real Gateway</h3>
            <p className="text-xs text-gray-600 mt-2">Endpoint: <code>/api/sms-webhook</code></p>
            <p className="text-xs text-gray-600 mt-1">Payload: <code>{`{ "text": "...", "sender": "..." }`}</code></p>
        </div>
      </div>
    </div>
  );
}
