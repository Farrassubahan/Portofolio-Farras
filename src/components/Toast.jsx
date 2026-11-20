import React from 'react';
import { Check, X } from 'lucide-react';

export default function Toast({ show, message, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-3.5 py-2.5 bg-[#161b22] border border-[#30363d] text-[#e6edf3] rounded-md shadow-xl text-xs font-mono">
      <div className="w-4 h-4 rounded-full bg-[#238636] flex items-center justify-center shrink-0">
        <Check className="w-2.5 h-2.5 text-white" />
      </div>
      <span className="text-[#c9d1d9]">{message}</span>
      <button
        onClick={onClose}
        className="p-1 hover:bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3] rounded transition-colors ml-1 cursor-pointer"
        aria-label="Tutup"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
