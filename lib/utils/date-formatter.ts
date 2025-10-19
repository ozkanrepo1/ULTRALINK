
// Date formatter utility
export const formatDate = (date: Date | string | null | undefined, format: 'short' | 'long' | 'datetime' = 'short'): string => {
  if (!date) return '-';
  
  const d = new Date(date);
  
  if (isNaN(d.getTime())) return '-';
  
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  
  if (format === 'short') {
    return `${day}.${month}.${year}`;
  } else if (format === 'long') {
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    return `${day} ${months[d.getMonth()]} ${year}`;
  } else {
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }
};

export const getDaysUntil = (date: Date | string | null | undefined): number => {
  if (!date) return 0;
  
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  
  const diff = d.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const isOverdue = (date: Date | string | null | undefined): boolean => {
  return getDaysUntil(date) < 0;
};
