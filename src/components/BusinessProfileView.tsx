import { Building2, Plus, Save, Trash2, Upload, UserPlus, X } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import {
  EMPTY_CLIENT,
  INDIAN_STATES,
  extractStateCodeFromGstin,
} from '../data/indianStates';
import { BusinessProfile, ClientDetails } from '../types/billing';

interface BusinessProfileViewProps {
  profile: BusinessProfile;
  clients: ClientDetails[];
  onSaveProfile: (profile: BusinessProfile) => void;
  onApplyProfileToActive: (profile: BusinessProfile) => void;
  onSaveClient: (client: ClientDetails) => void;
  onDeleteClient: (id: string) => void;
  onBillClient: (client: ClientDetails) => void;
}

const INPUT_CLS =
  'w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900';

const LABEL_CLS = 'block text-xs font-medium text-slate-600 mb-1';

export function BusinessProfileView({
  profile,
  clients,
  onSaveProfile,
  onApplyProfileToActive,
  onSaveClient,
  onDeleteClient,
  onBillClient,
}: BusinessProfileViewProps) {
  const [draftProfile, setDraftProfile] = useState<BusinessProfile>(profile);
  const [newClient, setNewClient] = useState<ClientDetails>({ ...EMPTY_CLIENT });
  const [statusMsg, setStatusMsg] = useState('');

  const showStatus = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 2600);
  };

  const updateProfile = (patch: Partial<BusinessProfile>) => {
    const next = { ...draftProfile, ...patch };
    if (patch.gstin !== undefined) {
      const code = extractStateCodeFromGstin(patch.gstin);
      if (code) next.stateCode = code;
      if (!next.pan && patch.gstin.trim().length >= 12) {
        next.pan = patch.gstin.trim().toUpperCase().slice(2, 12);
      }
    }
    setDraftProfile(next);
  };

  const handleUpload = (
    e: ChangeEvent<HTMLInputElement>,
    field: 'logoDataUrl' | 'signatureDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024 * 2) {
      showStatus('Image must be smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ [field]: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddClient = () => {
    if (!newClient.name.trim() && !newClient.company.trim()) {
      showStatus('Enter a client name or company.');
      return;
    }
    onSaveClient(newClient);
    setNewClient({ ...EMPTY_CLIENT });
    showStatus('Client added to directory.');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Business Profile & Saved Clients
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Save your company details, GSTIN, logo, and bank account once to auto-fill every new bill and quotation.
          </p>
        </div>
        {statusMsg && (
          <span className="text-xs font-semibold text-emerald-700">{statusMsg}</span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Default Business Profile */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-slate-700" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Default Business Details
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onApplyProfileToActive(draftProfile);
                  showStatus('Applied to current open document.');
                }}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Apply to Current Bill
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveProfile(draftProfile);
                  showStatus('Default business profile saved.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {draftProfile.logoDataUrl ? (
              <div className="relative w-16 h-16 border border-slate-200 rounded p-1">
                <img
                  src={draftProfile.logoDataUrl}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => updateProfile({ logoDataUrl: '' })}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-slate-900 text-white rounded-full flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 rounded-md cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Logo</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleUpload(e, 'logoDataUrl')}
                  className="hidden"
                />
              </label>
            )}

            <div className="flex-1 min-w-[200px]">
              <label className={LABEL_CLS}>Legal / Trade Name</label>
              <input
                type="text"
                value={draftProfile.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                className={INPUT_CLS}
                placeholder="Your Business Name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={LABEL_CLS}>GSTIN</label>
              <input
                type="text"
                maxLength={15}
                value={draftProfile.gstin}
                onChange={(e) => updateProfile({ gstin: e.target.value.toUpperCase() })}
                className={`${INPUT_CLS} font-mono-num uppercase`}
                placeholder="27AABCU9603R1ZM"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>PAN</label>
              <input
                type="text"
                maxLength={10}
                value={draftProfile.pan}
                onChange={(e) => updateProfile({ pan: e.target.value.toUpperCase() })}
                className={`${INPUT_CLS} font-mono-num uppercase`}
                placeholder="AABCU9603R"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>State</label>
              <select
                value={draftProfile.stateCode}
                onChange={(e) => updateProfile({ stateCode: e.target.value })}
                className={INPUT_CLS}
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} - {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={LABEL_CLS}>Registered Address</label>
            <textarea
              rows={2}
              value={draftProfile.address}
              onChange={(e) => updateProfile({ address: e.target.value })}
              className={INPUT_CLS}
              placeholder="Office / Shop Address"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLS}>Phone</label>
              <input
                type="text"
                value={draftProfile.phone}
                onChange={(e) => updateProfile({ phone: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Email</label>
              <input
                type="email"
                value={draftProfile.email}
                onChange={(e) => updateProfile({ email: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLS}>Bank Name</label>
              <input
                type="text"
                value={draftProfile.bankName}
                onChange={(e) => updateProfile({ bankName: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Account Number</label>
              <input
                type="text"
                value={draftProfile.accountNumber}
                onChange={(e) => updateProfile({ accountNumber: e.target.value })}
                className={`${INPUT_CLS} font-mono-num`}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>IFSC Code</label>
              <input
                type="text"
                value={draftProfile.ifscCode}
                onChange={(e) => updateProfile({ ifscCode: e.target.value.toUpperCase() })}
                className={`${INPUT_CLS} font-mono-num uppercase`}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>UPI ID</label>
              <input
                type="text"
                value={draftProfile.upiId}
                onChange={(e) => updateProfile({ upiId: e.target.value })}
                className={`${INPUT_CLS} font-mono-num`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label className={LABEL_CLS}>Authorized Signatory</label>
              <input
                type="text"
                value={draftProfile.signatoryName}
                onChange={(e) => updateProfile({ signatoryName: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              {draftProfile.signatureDataUrl ? (
                <div className="inline-flex items-center gap-2 border border-slate-200 rounded px-2 py-1">
                  <img
                    src={draftProfile.signatureDataUrl}
                    alt="Signature"
                    className="h-8 object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => updateProfile({ signatureDataUrl: '' })}
                    className="text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="inline-flex items-center gap-2 h-[38px] px-3 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 rounded-md cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Signature</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleUpload(e, 'signatureDataUrl')}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </section>

        {/* Saved Clients Directory */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <UserPlus className="w-4 h-4 text-slate-700" />
            <h2 className="font-display text-base font-bold text-slate-900">
              Saved Clients ({clients.length})
            </h2>
          </div>

          {/* Add Client Mini Form */}
          <div className="space-y-2.5 pb-4 border-b border-slate-200">
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={newClient.company}
                onChange={(e) => setNewClient({ ...newClient, company: e.target.value })}
                placeholder="Company Name"
                className={INPUT_CLS}
              />
              <input
                type="text"
                value={newClient.name}
                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                placeholder="Contact Person"
                className={INPUT_CLS}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                maxLength={15}
                value={newClient.gstin}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  const detected = extractStateCodeFromGstin(val);
                  setNewClient({
                    ...newClient,
                    gstin: val,
                    stateCode: detected || newClient.stateCode,
                  });
                }}
                placeholder="Client GSTIN (Optional)"
                className={`${INPUT_CLS} font-mono-num uppercase`}
              />
              <input
                type="text"
                value={newClient.phone}
                onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                placeholder="Phone"
                className={INPUT_CLS}
              />
            </div>
            <input
              type="text"
              value={newClient.address}
              onChange={(e) => setNewClient({ ...newClient, address: e.target.value })}
              placeholder="Billing Address"
              className={INPUT_CLS}
            />
            <button
              type="button"
              onClick={handleAddClient}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Client</span>
            </button>
          </div>

          {/* Client List */}
          {clients.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">
              No saved clients yet. Add one above or click &ldquo;Save Client&rdquo; inside the editor.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 max-h-[420px] overflow-y-auto">
              {clients.map((c) => (
                <div key={c.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {c.company || c.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {[c.company && c.name ? c.name : '', c.gstin ? `GSTIN: ${c.gstin}` : '', c.phone]
                        .filter(Boolean)
                        .join(' · ') || 'No additional details'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onBillClient(c)}
                      className="px-2.5 py-1 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                    >
                      Bill
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteClient(c.id)}
                      aria-label="Delete client"
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
