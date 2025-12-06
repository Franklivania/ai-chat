import * as Haptics from 'expo-haptics';

export const mediumHaptics = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}