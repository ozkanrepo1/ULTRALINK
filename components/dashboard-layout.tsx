import MainLayout from './main-layout';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title = 'Dashboard' }: DashboardLayoutProps) {
  return <MainLayout title={title}>{children}</MainLayout>;
}
