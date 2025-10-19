
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { 
  Home, 
  Settings, 
  Wrench, 
  Calendar, 
  FileText, 
  AlertTriangle, 
  Monitor, 
  List, 
  Archive, 
  CalendarCheck, 
  BarChart3,
  LogOut,
  Target,
  ShoppingCart,
  GraduationCap,
  Shield,
  Globe,
  Users
} from 'lucide-react';

type MenuItem = 
  | { type: 'link'; href: string; label: string; icon: any }
  | { type: 'divider' };

const menuItems: MenuItem[] = [
  { type: 'link', href: '/portal', label: 'Ana Portal', icon: Globe },
  { type: 'link', href: '/dashboard', label: 'Gösterge Paneli', icon: Home },
  { type: 'link', href: '/machines', label: 'Makine Girişi', icon: Settings },
  { type: 'link', href: '/devices', label: 'Cihaz Girişi', icon: Monitor },
  { type: 'link', href: '/maintenance/checklists', label: 'Bakım Kontrol Listesi', icon: FileText },
  { type: 'link', href: '/maintenance/plans', label: 'Bakım Planı', icon: Wrench },
  { type: 'link', href: '/maintenance/calendar', label: 'Planlı Bakım Takvimi', icon: Calendar },
  { type: 'link', href: '/maintenance/mandatory', label: 'Zorunlu Bakım Takibi', icon: AlertTriangle },
  { type: 'link', href: '/devices/list', label: 'Cihaz Listesi', icon: List },
  { type: 'link', href: '/calibration/records', label: 'Kalibrasyon Kayıtları', icon: Archive },
  { type: 'link', href: '/calibration/calendar', label: 'Kalibrasyon Takvimi', icon: CalendarCheck },
  { type: 'link', href: '/msa/planning', label: 'MSA Planlaması', icon: BarChart3 },
  { type: 'divider' },
  { type: 'link', href: '/documents', label: 'Doküman Yönetimi', icon: FileText },
  { type: 'link', href: '/actions', label: 'Aksiyon Yönetimi', icon: Target },
  { type: 'link', href: '/procurement', label: 'Satınalma & Tedarikçi', icon: ShoppingCart },
  { type: 'link', href: '/training', label: 'Eğitim Modülü', icon: GraduationCap },
  { type: 'link', href: '/quality', label: 'Kalite Yönetimi', icon: Shield },
  { type: 'divider' },
  { type: 'link', href: '/reports', label: 'Raporlar ve Analiz', icon: BarChart3 },
  { type: 'link', href: '/admin/users', label: 'Kullanıcı Yönetimi', icon: Users }
];

export default function Sidebar() {
  const pathname = usePathname();

  const handleLogout = () => {
    signOut({ callbackUrl: '/auth/login' });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">Bakım Kalibrasyon Yönetim</div>
      </div>
      <ul className="sidebar-nav">
        {menuItems.map((item, index) => {
          if (item.type === 'divider') {
            return (
              <li 
                key={`divider-${index}`}
                style={{ 
                  borderTop: '2px solid var(--border-light)', 
                  marginTop: '8px',
                  marginBottom: '8px',
                  paddingTop: '8px',
                  listStyle: 'none'
                }}
              />
            );
          }
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link 
                href={item.href} 
                className={pathname === item.href ? 'active' : ''}
              >
                <Icon size={17} style={{ marginRight: '10px', flexShrink: 0 }} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
        <li 
          style={{ 
            marginTop: '16px', 
            borderTop: '2px solid var(--border-light)', 
            paddingTop: '8px',
            background: '#f8f9fa'
          }}
        >
          <button 
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              background: 'none',
              border: 'none',
              textAlign: 'left',
              padding: '12px 16px',
              color: 'var(--text)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontSize: '13.5px',
              fontWeight: 500
            }}
            onMouseEnter={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = 'linear-gradient(90deg, rgba(220, 53, 69, 0.1) 0%, transparent 100%)';
              target.style.color = '#dc3545';
              target.style.paddingLeft = '20px';
            }}
            onMouseLeave={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = 'none';
              target.style.color = 'var(--text)';
              target.style.paddingLeft = '16px';
            }}
          >
            <LogOut size={17} style={{ marginRight: '10px', flexShrink: 0 }} />
            <span>Çıkış Yap</span>
          </button>
        </li>
      </ul>
    </aside>
  );
}
