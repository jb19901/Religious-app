import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// A reminder the app wants on the phone. Everything is scheduled on the device:
// no server, no account, works offline.
export type Planned =
  | { id: string; title: string; body: string; at: Date }                                   // one-off (prayer times move daily)
  | { id: string; title: string; body: string; daily: { hour: number; minute: number } }
  | { id: string; title: string; body: string; weekly: { weekday: number; hour: number; minute: number } }; // weekday 1 = Sunday

const CHANNEL = 'reminders';
export const notificationsSupported = Platform.OS === 'ios' || Platform.OS === 'android';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
  });
}

export async function ensurePermission(ask: boolean): Promise<boolean> {
  if (!notificationsSupported) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Prayer reminders', importance: Notifications.AndroidImportance.HIGH });
  }
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  if (!ask || !cur.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

let last = '';
/** Replace every scheduled reminder with this plan. Skips the work if nothing changed. */
export async function syncReminders(plan: Planned[], ask = false) {
  if (!notificationsSupported) return;
  const key = JSON.stringify(plan);
  if (key === last) return;
  if (!(await ensurePermission(ask && plan.length > 0))) return;
  last = key;
  await Notifications.cancelAllScheduledNotificationsAsync();
  const now = Date.now();
  // iOS keeps at most 64 pending notifications; plans stay well under that.
  for (const p of plan.slice(0, 60)) {
    const content = { title: p.title, body: p.body, sound: true };
    let trigger: Notifications.NotificationTriggerInput;
    if ('at' in p) {
      if (p.at.getTime() <= now) continue;
      trigger = { type: Notifications.SchedulableTriggerInputTypes.DATE, date: p.at, channelId: CHANNEL };
    } else if ('daily' in p) {
      trigger = { type: Notifications.SchedulableTriggerInputTypes.DAILY, ...p.daily, channelId: CHANNEL };
    } else {
      trigger = { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, ...p.weekly, channelId: CHANNEL };
    }
    await Notifications.scheduleNotificationAsync({ content, trigger }).catch(() => {});
  }
}
