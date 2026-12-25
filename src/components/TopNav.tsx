import { BookOpen, Calculator, FileText, FolderOpen, Info, Newspaper } from 'lucide-react';
import { GST_KNOWLEDGE_PAGES, GstKnowledgeSlug } from '../data/gstKnowledgePages';
import { SeoPageSlug } from '../data/seoPages';

export type WorkspaceView =
  | 'editor'
  | 'saved'
  | 'calculator'
  | 'news'
  | 'gst-amendment-bills-2026-parliament-approval'
  | 'about'
  | 'privacy'
  | 'terms'
  | SeoPageSlug
  | GstKnowledgeSlug;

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
    {
      id: 'what-is-gst-india-registration-returns',
      label: 'GST Guides',
      mobileLabel: 'Guides',
      icon: BookOpen,
    },
    { id: 'news', label: 'GST News', mobileLabel: 'News', icon: Newspaper },
    { id: 'about', label: 'About', mobileLabel: 'About', icon: Info },
  ];

  const isKnowledgePage = GST_KNOWLEDGE_PAGES.some((g) => g.slug === activeView);

  return (
    <header className="no-print sticky top-0 z-30 bg-slate-900 border-b border-slate-800">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('editor')}
          className="font-display text-sm sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        >
          India GST Bill
        </button>

        <nav className="flex items-center gap-0.5 sm:gap-5 shrink-0" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeView === item.id ||
              (item.id === 'news' && activeView === 'gst-amendment-bills-2026-parliament-approval') ||
              (item.id === 'what-is-gst-india-registration-returns' && isKnowledgePage) ||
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
                    ? 'border-sky-400 text-sky-300 font-semibold'
                    : 'border-transparent text-slate-300 hover:text-white font-medium'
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
