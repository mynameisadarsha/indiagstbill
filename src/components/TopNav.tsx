import { Calculator, FileText, FolderOpen, Info, Newspaper } from 'lucide-react';
import { SeoPageSlug } from '../data/seoPages';

export type WorkspaceView =
  | 'editor'
  | 'saved'
  | 'calculator'
  | 'news'
  | 'about'
  | 'privacy'
  | 'terms'
  | SeoPageSlug;

interface TopNavProps {
  activeView: WorkspaceView;
  onNavigate: (view: WorkspaceView) => void;
  savedCount: number;
}

export function TopNav({ activeView, onNavigate, savedCount }: TopNavProps) {
  const navItems: Array<{
    id: WorkspaceView;
    label: string;
    mobileLabel: string;
    icon: typeof FileText;
  }> = [
    { id: 'editor', label: 'Create Document', mobileLabel: 'Bill', icon: FileText },
    {
      id: 'saved',
      label: savedCount > 0 ? `Saved Bills (${savedCount})` : 'Saved Bills',
      mobileLabel: savedCount > 0 ? `Saved (${savedCount})` : 'Saved',
      icon: FolderOpen,
    },
    { id: 'calculator', label: 'GST Calculator', mobileLabel: 'GST Calc', icon: Calculator },
    { id: 'news', label: 'GST News', mobileLabel: 'News', icon: Newspaper },
    { id: 'about', label: 'About', mobileLabel: 'About', icon: Info },
  ];

  return (
    <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('editor')}
          className="font-display text-sm sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
        >
          India GST Bill
        </button>

        <nav className="flex items-center gap-0.5 sm:gap-5 shrink-0" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeView === item.id ||
              (item.id === 'about' && (activeView === 'privacy' || activeView === 'terms'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                className={`inline-flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-1 py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-w-[42px] sm:min-w-0 ${
                  isActive
                    ? 'border-slate-900 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-500 hover:text-slate-900 font-medium'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[10px] leading-tight sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
