import { BottomNav } from './bottom-nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <main>{children}</main>
      <BottomNav />
    </div>
  );
}
