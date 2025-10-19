
'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Clock } from 'lucide-react';
import { NotificationsPanel } from './notifications-panel';

export default function PortalHeader() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Portal ana sayfasında gösterme
  if (pathname === '/portal') {
    return null;
  }

  const formatDate = (date: Date) => {
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 
                    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="flex items-center gap-6 ml-auto">
      {/* Notifications */}
      <NotificationsPanel />

      {/* Portal Button */}
      <button
        onClick={() => router.push('/portal')}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
        title="Ana Portal'a Dön"
      >
        <Home className="w-4 h-4" />
        <span className="text-sm font-medium">Portal Ana Sayfa</span>
      </button>

      {/* Date & Time Display */}
      <div className="flex items-center gap-3 px-4 py-2 bg-white border shadow-sm">
        <Clock className="w-4 h-4 text-gray-600" />
        <div className="text-right">
          <div className="text-xs text-gray-600">
            {formatDate(currentTime)}
          </div>
          <div className="text-sm font-semibold text-gray-900">
            {formatTime(currentTime)}
          </div>
        </div>
      </div>
    </div>
  );
}
