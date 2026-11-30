import { Check, Megaphone, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import {
  ADSENSE_CONFIG,
  AdPlacementId,
  DEFAULT_SPONSOR_CREATIVES,
  SponsorCreative,
} from '../config/ads';

interface AdvertiseModalProps {
  isOpen: boolean;
  initialPlacement: AdPlacementId;
  creatives: Record<AdPlacementId, SponsorCreative>;
  onSaveCreatives: (next: Record<AdPlacementId, SponsorCreative>) => void;
  onClose: () => void;
}

const INPUT_CLS =
  'w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900';

export function AdvertiseModal({
  isOpen,
  initialPlacement,
  creatives,
  onSaveCreatives,
  onClose,
}: AdvertiseModalProps) {
  const [tab, setTab] = useState<'rates' | 'manage'>('rates');
  const [selectedSlot, setSelectedSlot] = useState<AdPlacementId>(initialPlacement);
  const [drafts, setDrafts] = useState<Record<AdPlacementId, SponsorCreative>>(creatives);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const activeDraft = drafts[selectedSlot];

  const updateActiveDraft = (patch: Partial<SponsorCreative>) => {
    setDrafts({
      ...drafts,
      [selectedSlot]: { ...activeDraft, ...patch },
    });
  };

  const handleSave = () => {
    onSaveCreatives(drafts);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleReset = () => {
    setDrafts(DEFAULT_SPONSOR_CREATIVES);
    onSaveCreatives(DEFAULT_SPONSOR_CREATIVES);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="advertise-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-lg">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-4 h-4 text-slate-700" />
            <h2 id="advertise-modal-title" className="font-display text-base font-bold text-slate-900">
              Ad Placements & Sponsorships
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pt-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md w-fit">
            <button
              type="button"
              onClick={() => setTab('rates')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                tab === 'rates'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              Sponsor Placements
            </button>
            <button
              type="button"
              onClick={() => setTab('manage')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                tab === 'manage'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              Manage Ads & AdSense
            </button>
          </div>
        </div>

        {tab === 'rates' ? (
          <div className="p-6 space-y-5 text-sm">
            <p className="text-slate-600 leading-relaxed">
              India GST Bill is 100% free for Indian shopkeepers, traders, freelancers, and SMEs. We fund operations through Google AdSense and direct Indian B2B sponsorships across three non-intrusive placements:
            </p>

            <div className="border border-slate-200 rounded-lg divide-y divide-slate-200">
              {(
                [
                  {
                    id: 'top-leaderboard',
                    title: 'Top Workspace Leaderboard',
                    size: '728 × 90 Desktop / 320 × 50 Mobile',
                    desc: 'First-screen placement directly above the GST & Quotation builder.',
                  },
                  {
                    id: 'inline-banner',
                    title: 'Workspace Native Partner Banner',
                    size: 'Responsive Full-Width Card',
                    desc: 'Appears below the live invoice workspace for high-intent B2B tools (CA services, Tally/accounting, loans, payment gateways).',
                  },
                  {
                    id: 'post-download-rect',
                    title: 'Post-PDF Download Card',
                    size: '300 × 250 Medium Rectangle',
                    desc: 'Shown right when a business downloads their finished GST bill or quotation PDF.',
                  },
                ] as const
              ).map((slot) => (
                <div
                  key={slot.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{slot.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 font-mono-num">{slot.size}</div>
                    <p className="text-xs text-slate-600 mt-1">{slot.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot.id);
                      setTab('manage');
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    Configure Slot
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 space-y-1.5">
              <div className="font-semibold text-slate-900">
                Google AdSense Status:{' '}
                {ADSENSE_CONFIG.clientId
                  ? `Connected (${ADSENSE_CONFIG.clientId})`
                  : 'Not set — showing Direct Sponsor slots'}
              </div>
              <p className="text-slate-600 leading-relaxed">
                To serve automatic Google AdSense ads in production, set{' '}
                <code className="font-mono-num bg-white px-1 py-0.5 border border-slate-200 rounded">
                  VITE_ADSENSE_CLIENT_ID
                </code>{' '}
                and slot IDs (
                <code className="font-mono-num bg-white px-1 py-0.5 border border-slate-200 rounded">
                  VITE_ADSENSE_SLOT_TOP
                </code>
                ,{' '}
                <code className="font-mono-num bg-white px-1 py-0.5 border border-slate-200 rounded">
                  VITE_ADSENSE_SLOT_INLINE
                </code>
                ,{' '}
                <code className="font-mono-num bg-white px-1 py-0.5 border border-slate-200 rounded">
                  VITE_ADSENSE_SLOT_DOWNLOAD
                </code>
                ) in your environment variables. Leave empty to run Direct Sponsor banners configured below.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label className="text-xs font-semibold text-slate-700" htmlFor="slotSelect">
                  Select Direct Sponsor Placement
                </label>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <select
                id="slotSelect"
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value as AdPlacementId)}
                className={INPUT_CLS}
              >
                <option value="top-leaderboard">Top Leaderboard (728 × 90)</option>
                <option value="inline-banner">Workspace Native Banner</option>
                <option value="post-download-rect">Post-Download Rectangle (300 × 250)</option>
              </select>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Sponsor Name
                  </label>
                  <input
                    type="text"
                    value={activeDraft.sponsorName}
                    onChange={(e) => updateActiveDraft({ sponsorName: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="e.g. RazorpayX / ClearTax"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={activeDraft.ctaLabel}
                    onChange={(e) => updateActiveDraft({ ctaLabel: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="Try Free"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Headline</label>
                <input
                  type="text"
                  value={activeDraft.headline}
                  onChange={(e) => updateActiveDraft({ headline: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={activeDraft.description}
                  onChange={(e) => updateActiveDraft({ description: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Sponsor Destination URL (https://...)
                </label>
                <input
                  type="url"
                  value={activeDraft.targetUrl}
                  onChange={(e) => updateActiveDraft({ targetUrl: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="https://sponsor-website.in"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                {savedNotice && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <Check className="w-3.5 h-3.5" />
                    <span>Sponsor updated</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-xs transition-colors cursor-pointer"
                >
                  Save Sponsor Ad
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
