
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import MainLayout from '@/components/main-layout';
import DashboardStats from './_components/dashboard-stats';
import MaintenanceTable from './_components/maintenance-table';
import CalibrationTable from './_components/calibration-table';
import { DashboardCharts } from '@/components/dashboard-charts';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/login');
  }

  return (
    <MainLayout title="Gösterge Paneli">
      <DashboardStats />
      <DashboardCharts />
      <MaintenanceTable />
      <CalibrationTable />
    </MainLayout>
  );
}
