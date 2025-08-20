'use client';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

export default function NotificationModal({ isOpen, onClose, title, message, type = 'info' }: NotificationModalProps) {
  if (!isOpen) return null;

  let headerClasses = "";
  let buttonClasses = "";

  switch (type) {
    case 'success':
      headerClasses = "text-green-500";
      buttonClasses = "bg-green-600 hover:bg-green-700";
      break;
    case 'error':
      headerClasses = "text-red-500";
      buttonClasses = "bg-red-600 hover:bg-red-700";
      break;
    case 'info':
    default:
      headerClasses = "text-blue-500";
      buttonClasses = "bg-blue-600 hover:bg-blue-700";
      break;
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center">
      <div className="bg-slate-800 p-6 rounded-lg shadow-xl w-full max-w-md mx-4 text-white">
        <h2 className={`text-xl font-bold mb-4 ${headerClasses}`}>{title}</h2>
        <p className="mb-6">{message}</p>
        <div className="flex justify-end">
          <button 
            onClick={onClose} 
            className={`px-4 py-2 text-white rounded-lg transition-colors ${buttonClasses}`}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}