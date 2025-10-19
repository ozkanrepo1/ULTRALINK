
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils/date-formatter';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function MachineDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: session, status } = useSession() || {};
  const [machine, setMachine] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchMachine();
    }
  }, [status]);

  const fetchMachine = async () => {
    try {
      const response = await fetch(`/api/machines/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setMachine(data);
      } else {
        toast.error('Makine bulunamadı');
        router.push('/machines');
      }
    } catch (error) {
      console.error('Error fetching machine:', error);
      toast.error('Makine yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/machines/${params.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        toast.success('Makine başarıyla silindi');
        router.push('/machines');
      } else {
        toast.error('Makine silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting machine:', error);
      toast.error('Makine silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Yükleniyor...</div>
      </div>
    );
  }

  if (!machine) return null;

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/machines">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Geri
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{machine.name}</h1>
              <p className="text-gray-500 mt-1">Makine Detayları</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/machines/${params.id}/edit`}>
              <Button variant="outline">
                <Edit2 className="h-4 w-4 mr-2" />
                Düzenle
              </Button>
            </Link>
            {!deleteConfirm ? (
              <Button
                variant="outline"
                onClick={() => setDeleteConfirm(true)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Sil
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDeleteConfirm(false)}
                >
                  İptal
                </Button>
                <Button
                  size="sm"
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Evet, Sil
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Basic Information */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Temel Bilgiler</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">Makine Kodu</label>
              <p className="text-gray-900 mt-1">{machine.code}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Makine Adı</label>
              <p className="text-gray-900 mt-1">{machine.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Tip</label>
              <p className="text-gray-900 mt-1">{machine.type || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Üretici</label>
              <p className="text-gray-900 mt-1">{machine.manufacturer || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Model</label>
              <p className="text-gray-900 mt-1">{machine.model || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Seri No</label>
              <p className="text-gray-900 mt-1">{machine.serialNo || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Satın Alma Tarihi</label>
              <p className="text-gray-900 mt-1">{formatDate(machine.purchaseDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Garanti Bitiş Tarihi</label>
              <p className="text-gray-900 mt-1">{formatDate(machine.warrantyEndDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Konum</label>
              <p className="text-gray-900 mt-1">{machine.location || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Durum</label>
              <p className="text-gray-900 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  machine.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {machine.status === 'active' ? 'Aktif' : 'Pasif'}
                </span>
              </p>
            </div>
          </div>

          {machine.technicalSpecs && (
            <div className="mt-6">
              <label className="text-sm font-medium text-gray-500">Teknik Özellikler</label>
              <p className="text-gray-900 mt-1 whitespace-pre-wrap">{machine.technicalSpecs}</p>
            </div>
          )}

          {machine.notes && (
            <div className="mt-6">
              <label className="text-sm font-medium text-gray-500">Notlar</label>
              <p className="text-gray-900 mt-1 whitespace-pre-wrap">{machine.notes}</p>
            </div>
          )}
        </Card>

        {/* Maintenance Records */}
        {machine.maintenanceRecords && machine.maintenanceRecords.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Son Bakım Kayıtları</h2>
            <div className="space-y-3">
              {machine.maintenanceRecords.map((record: any) => (
                <div key={record.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{record.maintenanceType || 'Bakım'}</p>
                      <p className="text-sm text-gray-500">
                        Planlanan: {formatDate(record.scheduledDate)} 
                        {record.completedDate && ` | Tamamlanan: ${formatDate(record.completedDate)}`}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      record.status === 'completed' ? 'bg-green-100 text-green-700' :
                      record.status === 'overdue' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {record.status === 'completed' ? 'Tamamlandı' :
                       record.status === 'overdue' ? 'Gecikmiş' :
                       'Planlı'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
