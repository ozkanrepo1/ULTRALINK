
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import MainLayout from '@/components/main-layout';
import DeviceForm from './_components/device-form';
import DeviceList from './_components/device-list';

export default async function DevicesPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/login');
  }

  return (
    <MainLayout title="Ölçüm Cihazı Girişi">
      <DeviceForm />
      <DeviceList />
    </MainLayout>
  );
}
