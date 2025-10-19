
'use client';

import { useEffect, useState } from 'react';

interface StatsData {
  oeeRate: number;
  mtbfHours: number;
  costRatio: number;
  mttrMinutes: number;
  activeMachines: number;
  pendingMaintenance: number;
  measurementDevices: number;
  upcomingCalibrations: number;
}

export default function DashboardStats() {
  const [stats, setStats] = useState<StatsData>({
    oeeRate: 78,
    mtbfHours: 238,
    costRatio: 0.45,
    mttrMinutes: 32,
    activeMachines: 15,
    pendingMaintenance: 3,
    measurementDevices: 8,
    upcomingCalibrations: 2
  });

  useEffect(() => {
    // Fetch real stats from API
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/dashboard/stats');
        if (response.ok) {
          const data = await response.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-value">{stats.oeeRate}%</div>
        <div className="stat-label">OEE ORANI</div>
        <div className="stat-detail">{stats.mtbfHours} saat MTBF</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{stats.costRatio}%</div>
        <div className="stat-label">BAKIM MALİYETİ / CİRO</div>
        <div className="stat-detail">{stats.mttrMinutes} dakika MTTR</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{stats.activeMachines}</div>
        <div className="stat-label">AKTİF MAKİNE</div>
        <div className="stat-detail">{stats.pendingMaintenance} bakım bekliyor</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{stats.measurementDevices}</div>
        <div className="stat-label">ÖLÇÜM CİHAZI</div>
        <div className="stat-detail">{stats.upcomingCalibrations} kalibrasyon yaklaşıyor</div>
      </div>
    </div>
  );
}
