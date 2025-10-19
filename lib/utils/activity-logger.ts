
// Activity logger utility
export const logActivity = async (
  action: string,
  module: string,
  entityId?: string,
  entityType?: string,
  description?: string
) => {
  try {
    const response = await fetch('/api/activity-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        module,
        entityId,
        entityType,
        description
      })
    });

    if (!response.ok) {
      console.error('Failed to log activity');
    }
  } catch (error) {
    console.error('Activity logging error:', error);
  }
};
