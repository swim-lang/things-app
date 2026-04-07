import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, borders, type } from '../design/theme';
import type { Reward, RewardColor } from '../data/mockRewards';

interface Props {
  reward: Reward;
  compact?: boolean;
  onPress?: () => void;
}

const bgFor = (color: RewardColor): string => {
  switch (color) {
    case 'clay':
      return colors.clay;
    case 'sage':
      return colors.sage;
    case 'butter':
      return colors.butter;
    case 'ink':
      return colors.ink;
    default:
      return colors.surface;
  }
};

export function RewardCard({ reward, compact = false, onPress }: Props) {
  const bg = bgFor(reward.color);
  const isDark = reward.color === 'ink';
  const titleColor = isDark ? colors.base : colors.ink;
  const noteColor = isDark ? colors.muted : colors.muted;
  const progressLabel = reward.progress > 0 ? `${reward.progress}/${reward.cost}` : `— / ${reward.cost}`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: bg, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.textBlock}>
          <Text style={[styles.name, { color: titleColor }]}>{reward.name}</Text>
          {reward.note && (
            <Text style={[styles.note, { color: noteColor }]}>{reward.note}</Text>
          )}
        </View>
        <View
          style={[
            styles.progressTag,
            isDark && { backgroundColor: colors.base, borderColor: colors.base },
          ]}
        >
          <Text style={styles.progressLabel}>{progressLabel}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  textBlock: {
    flex: 1,
    gap: 4,
  },
  name: {
    ...type.taskTitleSmall,
    lineHeight: 20,
  },
  note: {
    ...type.bodyItalic,
  },
  progressTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  progressLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 11,
    color: colors.ink,
  },
});
