import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, borders, type } from '../design/theme';
import type { Task } from '../data/types';

interface Props {
  task: Task;
  variant?: 'caught' | 'neutral' | 'dark';
  featured?: boolean;
  onPress?: () => void;
}

export function TaskRow({ task, variant = 'neutral', featured = false, onPress }: Props) {
  const isDark = variant === 'dark';
  const bg = featured ? colors.clay : isDark ? colors.ink : colors.surface;
  const titleColor = isDark ? colors.base : colors.ink;
  // Meta text: on clay-featured or dark cards, muted grey disappears. Use ink / muted-ink fallback.
  const metaColor = featured ? colors.ink : isDark ? colors.muted : colors.muted;

  const metaParts = [`${task.context}`, `${task.time}m`, task.energy, task.window];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: bg, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View style={styles.titleRow}>
        <Text style={[styles.title, { color: titleColor }]}>{task.name}</Text>
        {task.dread && (
          <View style={styles.dreadTag}>
            <Text style={styles.dreadLabel}>dread</Text>
          </View>
        )}
      </View>
      <Text style={[styles.meta, { color: metaColor }]}>
        {metaParts.map((p, i) => (
          <Text key={i}>
            {i > 0 && <Text style={styles.sep}>{' · '}</Text>}
            {p}
          </Text>
        ))}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    marginBottom: 10,
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    ...type.taskTitleSmall,
    flex: 1,
  },
  meta: {
    ...type.caption,
    textTransform: 'uppercase',
  },
  sep: {
    fontFamily: 'SohneMono-Kraftig',
  },
  dreadTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: colors.butter,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  dreadLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 8,
    color: colors.ink,
    textTransform: 'uppercase',
  },
});
