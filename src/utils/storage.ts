import { BillingDocument, BusinessProfile, ClientDetails } from '../types/billing';
import { EMPTY_BUSINESS } from '../data/indianStates';

const KEYS = {
  DOCUMENTS: 'billmint_saved_documents_v1',
  BUSINESS_PROFILE: 'billmint_business_profile_v1',
  CLIENTS: 'billmint_saved_clients_v1',
  ACTIVE_DOC: 'billmint_active_draft_v1',
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSavedDocuments(): BillingDocument[] {
  return safeParse<BillingDocument[]>(localStorage.getItem(KEYS.DOCUMENTS), []).map((doc) => ({
    ...doc,
    currency: 'INR',
  }));
}

export function saveDocumentToHistory(doc: BillingDocument): BillingDocument[] {
  const existing = loadSavedDocuments();
  const updatedDoc: BillingDocument = {
    ...doc,
    updatedAt: new Date().toISOString(),
  };
  const idx = existing.findIndex((d) => d.id === doc.id);
  const next = idx >= 0 ? existing.map((d, i) => (i === idx ? updatedDoc : d)) : [updatedDoc, ...existing];
  localStorage.setItem(KEYS.DOCUMENTS, JSON.stringify(next));
  return next;
}

export function deleteDocumentFromHistory(id: string): BillingDocument[] {
  const next = loadSavedDocuments().filter((d) => d.id !== id);
  localStorage.setItem(KEYS.DOCUMENTS, JSON.stringify(next));
  return next;
}

export function loadBusinessProfile(): BusinessProfile {
  return safeParse<BusinessProfile>(localStorage.getItem(KEYS.BUSINESS_PROFILE), { ...EMPTY_BUSINESS });
}

export function saveBusinessProfile(profile: BusinessProfile): void {
  localStorage.setItem(KEYS.BUSINESS_PROFILE, JSON.stringify(profile));
}

export function loadSavedClients(): ClientDetails[] {
  return safeParse<ClientDetails[]>(localStorage.getItem(KEYS.CLIENTS), []);
}

export function saveClientToDirectory(client: ClientDetails): ClientDetails[] {
  const existing = loadSavedClients();
  const id = client.id || `client_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const normalized: ClientDetails = { ...client, id };
  const idx = existing.findIndex((c) => c.id === id);
  const next = idx >= 0 ? existing.map((c, i) => (i === idx ? normalized : c)) : [normalized, ...existing];
  localStorage.setItem(KEYS.CLIENTS, JSON.stringify(next));
  return next;
}

export function deleteClientFromDirectory(id: string): ClientDetails[] {
  const next = loadSavedClients().filter((c) => c.id !== id);
  localStorage.setItem(KEYS.CLIENTS, JSON.stringify(next));
  return next;
}

export function loadActiveDraft(): BillingDocument | null {
  const draft = safeParse<BillingDocument | null>(localStorage.getItem(KEYS.ACTIVE_DOC), null);
  if (!draft) return null;
  return { ...draft, currency: 'INR' };
}

export function saveActiveDraft(doc: BillingDocument): void {
  try {
    localStorage.setItem(KEYS.ACTIVE_DOC, JSON.stringify(doc));
  } catch {
    // Ignore quota errors on large embedded images
  }
}
