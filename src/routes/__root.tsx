import '@/app/router';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { Toaster } from 'sonner';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-logo">
          Грузовые аукционы
        </Link>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <Toaster position="top-right" richColors />
    </div>
  );
}
