import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, AdPlacementId } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  placementId: AdPlacementId;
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

/**
 * Renders a Google AdSense display unit ONLY when an explicit AdSense slot ID
 * is configured. Never renders placeholder/filler "Sponsor This Slot" cards,
 * and should only be mounted inside content-rich publisher sections.
 */
export function AdSlot({ placementId }: AdSlotProps) {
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

  if (!isLiveAdsense) {
    return null;
  }

  const heightClass =
    placementId === 'top-leaderboard'
      ? 'min-h-[90px]'
      : placementId === 'post-download-rect'
        ? 'min-h-[250px]'
        : 'min-h-[100px]';

  return (
    <aside
      aria-label="Advertisement"
      className="no-print bg-slate-100/80 border border-slate-200 rounded-lg px-4 py-3"
    >
      <div className="text-[11px] font-medium text-slate-500 mb-1.5">Advertisement</div>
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
    </aside>
  );
}
