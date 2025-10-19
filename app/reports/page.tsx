
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download, FileText, TrendingUp, PieChart, BarChart3 } from 'lucide-react';
import { exportToExcel } from '@/lib/utils/excel-export';
import { formatDate } from '@/lib/utils/date-formatter';
import toast from 'react-hot-toast';

export default function ReportsPage() {
  const router = useRouter();
  const { data: session, status } = useSession() || {};
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status]);

  const generateMaintenanceReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/reports/maintenance');
      if (response.ok) {
        const data = await response.json();
        exportToExcel(data, 'Bakim_Raporu', 'Bakım');
        toast.success('Bakım raporu oluşturuldu');
      } else {
        toast.error('Rapor oluşturulamadı');
      }
    } catch (error) {
      console.error('Report error:', error);
      toast.error('Rapor oluşturulurken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const generateCalibrationReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/reports/calibration');
      if (response.ok) {
        const data = await response.json();
        exportToExcel(data, 'Kalibrasyon_Raporu', 'Kalibrasyon');
        toast.success('Kalibrasyon raporu oluşturuldu');
      } else {
        toast.error('Rapor oluşturulamadı');
      }
    } catch (error) {
      console.error('Report error:', error);
      toast.error('Rapor oluşturulurken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const generateMachineReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/reports/machines');
      if (response.ok) {
        const data = await response.json();
        exportToExcel(data, 'Makine_Raporu', 'Makineler');
        toast.success('Makine raporu oluşturuldu');
      } else {
        toast.error('Rapor oluşturulamadı');
      }
    } catch (error) {
      console.error('Report error:', error);
      toast.error('Rapor oluşturulurken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const reportTypes = [
    {
      title: 'Bakım Raporu',
      description: 'Tüm bakım kayıtlarının detaylı raporu',
      icon: FileText,
      color: 'blue',
      action: generateMaintenanceReport
    },
    {
      title: 'Kalibrasyon Raporu',
      description: 'Kalibrasyon kayıtları ve durum raporu',
      icon: TrendingUp,
      color: 'purple',
      action: generateCalibrationReport
    },
    {
      title: 'Makine Raporu',
      description: 'Makine envanteri ve durum raporu',
      icon: BarChart3,
      color: 'green',
      action: generateMachineReport
    },
    {
      title: 'Performans Analizi',
      description: 'Bakım performans analizi ve istatistikler',
      icon: PieChart,
      color: 'orange',
      action: () => toast('Yakında eklenecek')
    }
  ];

  if (status === 'loading') {
    return (
      <MainLayout title="Raporlar">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-lg">Yükleniyor...</div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Raporlar ve Analizler">
      <div className="space-y-6">
        {/* Date Range Filter */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Tarih Aralığı</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Başlangıç Tarihi
              </label>
              <Input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bitiş Tarihi
              </label>
              <Input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>
        </Card>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 bg-${report.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`h-6 w-6 text-${report.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{report.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{report.description}</p>
                <Button
                  onClick={report.action}
                  disabled={loading}
                  className="w-full"
                  size="sm"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Rapor Oluştur
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Recent Reports */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Son Oluşturulan Raporlar</h2>
          <div className="space-y-3">
            <p className="text-gray-500 text-center py-8">Henüz rapor oluşturulmadı</p>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
