
// Notification helper utility
export const createNotification = async (
  userId: string,
  title: string,
  message: string,
  type: 'info' | 'warning' | 'error' | 'success' | 'reminder',
  category?: string,
  link?: string
) => {
  try {
    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        title,
        message,
        type,
        category,
        link
      })
    });

    if (!response.ok) {
      console.error('Failed to create notification');
    }
  } catch (error) {
    console.error('Notification creation error:', error);
  }
};

export const markNotificationAsRead = async (notificationId: string) => {
  try {
    await fetch(`/api/notifications/${notificationId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isRead: true })
    });
  } catch (error) {
    console.error('Mark notification as read error:', error);
  }
};
