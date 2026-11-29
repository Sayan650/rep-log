import { Bell, Settings } from 'lucide-react';

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="heading">{title}</h1>
        {subtitle ? <p className="subheading">{subtitle}</p> : null}
      </div>
      <button className="icon-button" aria-label="Settings" type="button"><Settings size={18} /></button>
    </header>
  );
}
