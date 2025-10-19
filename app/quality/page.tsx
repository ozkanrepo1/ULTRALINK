'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { Shield, CheckCircle, AlertTriangle, TrendingUp, FileText } from 'lucide-react';

interface Stats {
  audits: number;
  capas: number;
  risks: number;
  changes: number;
}

export default function QualityPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({ audits: 0, capas: 0, risks: 0, changes: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [auditsRes, capasRes, risksRes, changesRes] = await Promise.all([
        fetch('/api/quality/audits'),
        fetch('/api/quality/capas'),
        fetch('/api/quality/risks'),
        fetch('/api/quality/changes')
      ]);
      const audits = await auditsRes.json();
      const capas = await capasRes.json();
      const risks = await risksRes.json();
      const changes = await changesRes.json();
      
      setStats({
        audits: audits.length,
        capas: capas.length,
        risks: risks.length,
        changes: changes.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kalite Yönetimi</h1>
          <p className="text-gray-600 mt-1">CAPA, iç denetim, risk analizi ve değişiklik yönetimi</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">İç Denetimler</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.audits}</p>
              </div>
              <Shield className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">CAPA</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{stats.capas}</p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Risk Değerlendirme</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">{stats.risks}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-orange-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Değişiklik Talepleri</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">{stats.changes}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <button 
            onClick={() => router.push('/quality/audits')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <Shield className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">İç Denetimler</h3>
            <p className="text-sm text-gray-600 mb-4">
              Denetim planlaması, bulgular ve raporlar
            </p>
            <div className="text-blue-600 text-sm font-medium">Denetimleri Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/quality/capas')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">CAPA</h3>
            <p className="text-sm text-gray-600 mb-4">
              Düzeltici ve önleyici faaliyetler
            </p>
            <div className="text-green-600 text-sm font-medium">CAPA'ları Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/quality/risks')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <AlertTriangle className="w-12 h-12 text-orange-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Risk Analizi</h3>
            <p className="text-sm text-gray-600 mb-4">
              Risk değerlendirme ve yönetimi
            </p>
            <div className="text-orange-600 text-sm font-medium">Riskleri Görüntüle →</div>
          </button>

          <button 
            onClick={() => router.push('/quality/changes')}
            className="bg-white p-6 shadow-sm border hover:shadow-md transition-shadow text-left"
          >
            <TrendingUp className="w-12 h-12 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Değişiklik Yönetimi</h3>
            <p className="text-sm text-gray-600 mb-4">
              Değişiklik talepleri ve onaylar
            </p>
            <div className="text-purple-600 text-sm font-medium">Değişiklikleri Görüntüle →</div>
          </button>
        </div>

        {/* Information */}
        <div className="bg-blue-50 border border-blue-200 p-6">
          <div className="flex items-start gap-4">
            <FileText className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Kalite Yönetim Sistemi
              </h3>
              <p className="text-blue-800 text-sm">
                Bu modül, organizasyonunuzun kalite yönetim sistemini destekler. İç denetimler, 
                CAPA süreçleri, risk değerlendirme ve değişiklik yönetimi ile sürekli iyileştirme 
                sağlanır. Tüm süreçler ISO 9001 ve diğer kalite standartlarına uyumlu şekilde 
                tasarlanmıştır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
