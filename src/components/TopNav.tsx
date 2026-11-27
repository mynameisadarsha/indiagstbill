import { Download } from 'lucide-react';

export type WorkspaceView = 'editor' | 'calculator' | 'saved' | 'profile';

interface TopNavProps {
  activeView: WorkspaceView;
  onNavigate: (view: WorkspaceView) => void;
  onDownloadPdf: () => void;
  savedCount: number;
}

export function TopNav({ activeView, onNavigate, onDownloadPdf, savedCount }: TopNavProps) {
  return (
    <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('editor')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
        >
          India GST Bill
        </button>

        <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => onNavigate('editor')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'editor'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Create Document
          </button>
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'calculator'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            GST Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'saved'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {savedCount > 0 ? `Saved Bills (${savedCount})` : 'Saved Bills'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'profile'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Business & Clients
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
