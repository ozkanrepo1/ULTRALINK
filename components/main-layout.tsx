
import Sidebar from './sidebar';
import PortalHeader from './portal-header';

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function MainLayout({ children, title }: MainLayoutProps) {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <header className="topbar">
          <h1>{title}</h1>
          <PortalHeader />
        </header>
        <section className="content">
          {children}
        </section>
      </main>
    </div>
  );
}
