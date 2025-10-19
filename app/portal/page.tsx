
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { 
  Settings, 
  FileText, 
  Wrench, 
  Target, 
  ShoppingCart, 
  GraduationCap, 
  Shield,
  Users,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function PortalPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const modules = [
    {
      title: 'Bakım ve Kalibrasyon Yönetimi',
      description: 'Makine bakımları, cihaz kalibrasyonları ve periyodik kontroller',
      icon: Wrench,
      color: 'bg-blue-500',
      href: '/dashboard',
      stats: { active: 24, pending: 8 }
    },
    {
      title: 'Doküman Yönetimi',
      description: 'Teknik dokümanlar, prosedürler ve talimatlar',
      icon: FileText,
      color: 'bg-green-500',
      href: '/documents',
      stats: { total: 156, updated: 12 }
    },
    {
      title: 'Aksiyon Yönetimi',
      description: 'Görevler, aksiyonlar ve takip sistemi',
      icon: Target,
      color: 'bg-purple-500',
      href: '/actions',
      stats: { open: 18, overdue: 3 }
    },
    {
      title: 'Satınalma ve Tedarikçi',
      description: 'Tedarikçi yönetimi, satınalma süreçleri ve değerlendirme',
      icon: ShoppingCart,
      color: 'bg-orange-500',
      href: '/procurement',
      stats: { suppliers: 45, orders: 23 }
    },
    {
      title: 'Eğitim Modülü',
      description: 'Eğitim planları, online eğitimler ve sertifikalar',
      icon: GraduationCap,
      color: 'bg-indigo-500',
      href: '/training',
      stats: { courses: 28, completed: 145 }
    },
    {
      title: 'Kalite Yönetimi',
      description: 'CAPA, iç denetim, risk analizi ve değişiklik yönetimi',
      icon: Shield,
      color: 'bg-red-500',
      href: '/quality',
      stats: { audits: 6, capas: 12 }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Kurumsal Yönetim Platformu
              </h1>
              <p className="mt-1 text-gray-600">
                Hoş geldiniz, {(session.user as any)?.firstName} {(session.user as any)?.lastName}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Rol</div>
                <div className="font-semibold text-gray-900 capitalize">
                  {(session.user as any)?.role || 'Kullanıcı'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Aktif Modüller</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">6</p>
              </div>
              <Activity className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Toplam Kullanıcı</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">42</p>
              </div>
              <Users className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Bekleyen Görevler</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">29</p>
              </div>
              <TrendingUp className="w-12 h-12 text-orange-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sistem Durumu</p>
                <p className="text-xl font-bold text-green-600 mt-1">Aktif</p>
              </div>
              <Settings className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <button
              key={module.title}
              onClick={() => router.push(module.href)}
              className="bg-white p-6 shadow-sm border hover:shadow-lg transition-all duration-300 hover:scale-105 text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${module.color} p-3 text-white group-hover:scale-110 transition-transform`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">
                    {Object.keys(module.stats)[0]}
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {Object.values(module.stats)[0]}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {module.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {module.description}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{Object.keys(module.stats)[1]}: {Object.values(module.stats)[1]}</span>
                <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
                  Modüle Git →
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Hızlı Erişim
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border hover:bg-gray-50 transition-colors text-left">
              <div className="text-sm font-medium text-gray-900">Yeni Bakım Planı</div>
              <div className="text-xs text-gray-500 mt-1">Bakım modülü</div>
            </button>
            <button className="p-4 border hover:bg-gray-50 transition-colors text-left">
              <div className="text-sm font-medium text-gray-900">Doküman Yükle</div>
              <div className="text-xs text-gray-500 mt-1">Doküman modülü</div>
            </button>
            <button className="p-4 border hover:bg-gray-50 transition-colors text-left">
              <div className="text-sm font-medium text-gray-900">Yeni Aksiyon</div>
              <div className="text-xs text-gray-500 mt-1">Aksiyon modülü</div>
            </button>
            <button className="p-4 border hover:bg-gray-50 transition-colors text-left">
              <div className="text-sm font-medium text-gray-900">Eğitim Atama</div>
              <div className="text-xs text-gray-500 mt-1">Eğitim modülü</div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
