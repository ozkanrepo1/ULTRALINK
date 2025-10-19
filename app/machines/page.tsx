
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import MainLayout from '@/components/main-layout';
import MachineForm from './_components/machine-form';
import MachineList from './_components/machine-list';

export default async function MachinesPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/login');
  }

  return (
    <MainLayout title="Makine Girişi">
      <MachineForm />
      <MachineList />
    </MainLayout>
  );
}
