import { ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, AdPlacementId, SponsorCreative } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  placementId: AdPlacementId;
  creative: SponsorCreative;
  onOpenAdvertiseModal: (placementId: AdPlacementId) => void;
}

let adsenseScriptInjected = false;

function ensureAdsenseScript(clientId: string) {
  if (adsenseScriptInjected || typeof document === 'undefined' || !clientId) return;
  const existing = document.querySelector(
    'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
  );
  if (existing) {
    adsenseScriptInjected = true;
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-billmint-adsense', 'true');
  document.head.appendChild(script);
  adsenseScriptInjected = true;
}

export function AdSlot({ placementId, creative, onOpenAdvertiseModal }: AdSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const slotId = ADSENSE_CONFIG.slots[placementId];
  const isLiveAdsense = Boolean(ADSENSE_CONFIG.clientId && slotId);

  useEffect(() => {
    if (!isLiveAdsense) return;
    ensureAdsenseScript(ADSENSE_CONFIG.clientId);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not ready or blocked by browser extension
    }
  }, [isLiveAdsense, slotId]);

  if (isLiveAdsense) {
    const heightClass =
      placementId === 'top-leaderboard'
        ? 'min-h-[90px]'
        : placementId === 'post-download-rect'
          ? 'min-h-[250px]'
          : 'min-h-[100px]';

    return (
      <div className="no-print bg-white border border-slate-200 rounded-lg px-4 py-3">
        <div className="text-[11px] font-medium text-slate-400 mb-1.5">Advertisement</div>
        <div className={`w-full flex items-center justify-center overflow-hidden ${heightClass}`}>
          <ins
            ref={insRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={ADSENSE_CONFIG.clientId}
            data-ad-slot={slotId}
            data-ad-format={placementId === 'post-download-rect' ? 'rectangle' : 'auto'}
            data-full-width-responsive="true"
          />
        </div>
      </div>
    );
  }

  const hasTargetUrl = Boolean(creative.targetUrl.trim());

  const content = (
    <div
      className={`flex ${
        placementId === 'post-download-rect'
          ? 'flex-col justify-between h-full gap-4'
          : 'flex-col sm:flex-row sm:items-center justify-between gap-4'
      }`}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
          <span>Sponsored</span>
          <span aria-hidden="true">·</span>
          <span>{creative.sponsorName}</span>
          <span aria-hidden="true">·</span>
          <span>{creative.sizeLabel}</span>
        </div>
        <div className="text-sm font-semibold text-slate-900 leading-snug">
          {creative.headline}
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{creative.description}</p>
      </div>

      <div className="shrink-0">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 group-hover:bg-slate-900 group-hover:text-white border border-slate-300 group-hover:border-slate-900 rounded-md transition-colors whitespace-nowrap">
          <span>{creative.ctaLabel || 'Learn More'}</span>
          {hasTargetUrl && <ExternalLink className="w-3.5 h-3.5" />}
        </span>
      </div>
    </div>
  );

  if (hasTargetUrl) {
    return (
      <a
        href={creative.targetUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className={`no-print group block bg-white border border-slate-200 hover:border-slate-300 rounded-lg px-4 py-3.5 transition-colors ${
          placementId === 'post-download-rect' ? 'min-h-[210px]' : ''
        }`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenAdvertiseModal(placementId)}
      className={`no-print group w-full text-left block bg-white border border-slate-200 hover:border-slate-300 rounded-lg px-4 py-3.5 transition-colors cursor-pointer ${
        placementId === 'post-download-rect' ? 'min-h-[210px]' : ''
      }`}
    >
      {content}
    </button>
  );
}
