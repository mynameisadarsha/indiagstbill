export type AdPlacementId = 'top-leaderboard' | 'inline-banner' | 'post-download-rect';

export interface SponsorCreative {
  placementId: AdPlacementId;
  sponsorName: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetUrl: string;
  sizeLabel: string;
}

export const ADSENSE_CONFIG = {
  clientId:
    (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() ||
    'ca-pub-7692827130298391',
  slots: {
    'top-leaderboard': (import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined)?.trim() || '',
    'inline-banner': (import.meta.env.VITE_ADSENSE_SLOT_INLINE as string | undefined)?.trim() || '',
    'post-download-rect':
      (import.meta.env.VITE_ADSENSE_SLOT_DOWNLOAD as string | undefined)?.trim() || '',
  } satisfies Record<AdPlacementId, string>,
};

export const DEFAULT_SPONSOR_CREATIVES: Record<AdPlacementId, SponsorCreative> = {
  'top-leaderboard': {
    placementId: 'top-leaderboard',
    sponsorName: 'Direct Sponsor Slot',
    headline: 'Reach thousands of Indian MSMEs, traders & freelancers creating GST bills daily',
    description:
      '728 × 90 Header Leaderboard · Ideal for CA firms, GST filing tools, business loans & payment apps.',
    ctaLabel: 'Sponsor This Slot',
    targetUrl: '',
    sizeLabel: '728 × 90 Leaderboard',
  },
  'inline-banner': {
    placementId: 'inline-banner',
    sponsorName: 'Featured Partner Placement',
    headline: 'Promote your Accounting, Banking, or Courier brand to verified Indian businesses',
    description:
      'High-visibility native card placed inside the invoice workspace without disrupting PDF creation.',
    ctaLabel: 'Book Native Ad',
    targetUrl: '',
    sizeLabel: 'Responsive Native Banner',
  },
  'post-download-rect': {
    placementId: 'post-download-rect',
    sponsorName: 'Post-Download Sponsor Slot',
    headline: 'Capture high-intent Indian business owners right after they generate an invoice',
    description:
      '300 × 250 Medium Rectangle shown on PDF export confirmation · Highest click-through placement.',
    ctaLabel: 'Advertise Here',
    targetUrl: '',
    sizeLabel: '300 × 250 Rectangle',
  },
};

const SPONSOR_STORAGE_KEY = 'billmint_sponsor_creatives_v1';

export function loadSponsorCreatives(): Record<AdPlacementId, SponsorCreative> {
  try {
    const raw = localStorage.getItem(SPONSOR_STORAGE_KEY);
    if (!raw) return DEFAULT_SPONSOR_CREATIVES;
    const parsed = JSON.parse(raw) as Partial<Record<AdPlacementId, SponsorCreative>>;
    return {
      'top-leaderboard': {
        ...DEFAULT_SPONSOR_CREATIVES['top-leaderboard'],
        ...parsed['top-leaderboard'],
      },
      'inline-banner': {
        ...DEFAULT_SPONSOR_CREATIVES['inline-banner'],
        ...parsed['inline-banner'],
      },
      'post-download-rect': {
        ...DEFAULT_SPONSOR_CREATIVES['post-download-rect'],
        ...parsed['post-download-rect'],
      },
    };
  } catch {
    return DEFAULT_SPONSOR_CREATIVES;
  }
}

export function saveSponsorCreatives(creatives: Record<AdPlacementId, SponsorCreative>): void {
  localStorage.setItem(SPONSOR_STORAGE_KEY, JSON.stringify(creatives));
}
