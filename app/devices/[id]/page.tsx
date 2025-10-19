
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

export default function DeviceDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: session, status } = useSession() || {};
  const [device, setDevice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchDevice();
    }
  }, [status]);

  const fetchDevice = async () => {
    try {
      const response = await fetch(`/api/devices/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setDevice(data);
      } else {
        toast.error('Cihaz bulunamadı');
        router.push('/devices');
      }
    } catch (error) {
      console.error('Error fetching device:', error);
      toast.error('Cihaz yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/devices/${params.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        toast.success('Cihaz başarıyla silindi');
        router.push('/devices');
      } else {
        toast.error('Cihaz silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting device:', error);
      toast.error('Cihaz silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Yükleniyor...</div>
      </div>
    );
  }

  if (!device) return null;

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/devices">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Geri
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{device.name}</h1>
              <p className="text-gray-500 mt-1">Cihaz Detayları</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/devices/${params.id}/edit`}>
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

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Temel Bilgiler</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">Cihaz Kodu</label>
              <p className="text-gray-900 mt-1">{device.code}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Cihaz Adı</label>
              <p className="text-gray-900 mt-1">{device.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Tip</label>
              <p className="text-gray-900 mt-1">{device.type || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Üretici</label>
              <p className="text-gray-900 mt-1">{device.manufacturer || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Model</label>
              <p className="text-gray-900 mt-1">{device.model || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Seri No</label>
              <p className="text-gray-900 mt-1">{device.serialNo || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Ölçüm Aralığı</label>
              <p className="text-gray-900 mt-1">{device.measurementRange || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Hassasiyet</label>
              <p className="text-gray-900 mt-1">{device.precision || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Kalibrasyon Periyodu</label>
              <p className="text-gray-900 mt-1">{device.calibrationPeriod} ay</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Son Kalibrasyon</label>
              <p className="text-gray-900 mt-1">{formatDate(device.lastCalibrationDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Sonraki Kalibrasyon</label>
              <p className="text-gray-900 mt-1">{formatDate(device.nextCalibrationDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Kullanım Yeri</label>
              <p className="text-gray-900 mt-1">{device.usageLocation || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Sorumlu Kişi</label>
              <p className="text-gray-900 mt-1">{device.responsiblePerson || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Durum</label>
              <p className="text-gray-900 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  device.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {device.status === 'active' ? 'Aktif' : 'Pasif'}
                </span>
              </p>
            </div>
          </div>

          {device.notes && (
            <div className="mt-6">
              <label className="text-sm font-medium text-gray-500">Notlar</label>
              <p className="text-gray-900 mt-1 whitespace-pre-wrap">{device.notes}</p>
            </div>
          )}
        </Card>

        {device.calibrationRecords && device.calibrationRecords.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Son Kalibrasyon Kayıtları</h2>
            <div className="space-y-3">
              {device.calibrationRecords.map((record: any) => (
                <div key={record.id} className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {record.provider || 'Kalibrasyon'}
                      </p>
                      <p className="text-sm text-gray-500">
                        Tarih: {formatDate(record.calibrationDate)} | Sonraki: {formatDate(record.nextCalibrationDate)}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      record.result === 'pass' ? 'bg-green-100 text-green-700' :
                      record.result === 'fail' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {record.result === 'pass' ? 'Başarılı' :
                       record.result === 'fail' ? 'Başarısız' :
                       'Koşullu'}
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
