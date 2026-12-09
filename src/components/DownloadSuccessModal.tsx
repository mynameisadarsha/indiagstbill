import { CheckCircle2, Save, X } from 'lucide-react';

interface DownloadSuccessModalProps {
  isOpen: boolean;
  docNumber: string;
  onSaveBill: () => void;
  onClose: () => void;
}

export function DownloadSuccessModal({
  isOpen,
  docNumber,
  onSaveBill,
  onClose,
}: DownloadSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-ready-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md shadow-lg p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h2 id="download-ready-title" className="font-display text-base font-bold text-slate-900">
                PDF Downloaded
              </h2>
              <p className="text-xs text-slate-600 mt-1 font-mono-num">
                {(docNumber || 'document').replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf has been saved to your device.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation"
            className="p-1 text-slate-400 hover:text-slate-900 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          You can save a copy of this document in your browser&apos;s Saved Bills list to re-edit, duplicate, or export again later.
        </p>

        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              onSaveBill();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Bill</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
