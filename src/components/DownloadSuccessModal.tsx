import { CheckCircle2, Save, X } from 'lucide-react';
import { AdPlacementId, SponsorCreative } from '../config/ads';
import { AdSlot } from './AdSlot';

interface DownloadSuccessModalProps {
  isOpen: boolean;
  docNumber: string;
  creative: SponsorCreative;
  onSaveBill: () => void;
  onOpenAdvertiseModal: (placementId: AdPlacementId) => void;
  onClose: () => void;
}

export function DownloadSuccessModal({
  isOpen,
  docNumber,
  creative,
  onSaveBill,
  onOpenAdvertiseModal,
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
              <p className="text-xs text-slate-600 mt-0.5 font-mono-num">
                {(docNumber || 'document').replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf is ready.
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

        {/* High-intent Post-Download Ad / Sponsor Placement */}
        <AdSlot
          placementId="post-download-rect"
          creative={creative}
          onOpenAdvertiseModal={(slotId) => {
            onClose();
            onOpenAdvertiseModal(slotId);
          }}
        />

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
