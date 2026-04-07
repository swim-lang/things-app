import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Thin wrapper so haptics no-op on web and we can centralize future tuning.

const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

export const haptics = {
  /** Light tap — used on chip/toggle selections. */
  tick() {
    if (!isNative) return;
    Haptics.selectionAsync().catch(() => {});
  },

  /** Soft success — used when a mark is earned (tap I started). */
  earnedMark() {
    if (!isNative) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  },

  /** Stronger success — used when a reward becomes available (5/5). */
  rewardUnlocked() {
    if (!isNative) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  },

  /** Celebration — used when a reward is claimed. */
  rewardClaimed() {
    if (!isNative) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setTimeout(
      () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}),
      150,
    );
  },
};
