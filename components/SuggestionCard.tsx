import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, borders, type } from '../design/theme';
import type { Suggestion } from '../data/types';

interface Props {
  suggestion: Suggestion;
  featured?: boolean;
  onDo?: () => void;
  onSwap?: () => void;
}

export function SuggestionCard({ suggestion, featured, onDo, onSwap }: Props) {
  const meta = `${suggestion.time}m · ${suggestion.energy}`;
  const rankLabel = featured
    ? `0${suggestion.rank} · best fit`
    : `0${suggestion.rank}`;

  return (
    <Pressable
      onPress={!featured ? onDo : undefined}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: featured ? colors.clay : colors.surface,
          opacity: pressed && !featured ? 0.9 : 1,
        },
      ]}
    >
      <View style={styles.headRow}>
        <Text style={styles.rank}>{rankLabel}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
      <Text
        style={
          featured
            ? [styles.title, { fontSize: 22, lineHeight: 24 }]
            : styles.titleSmall
        }
      >
        {suggestion.name}
      </Text>
      <Text style={[styles.reason, !featured && { color: colors.muted }]}>
        {suggestion.reason}
      </Text>
      {featured && (
        <View style={styles.buttonRow}>
          <Pressable style={styles.primaryBtn} onPress={onDo}>
            <Text style={styles.primaryBtnLabel}>Do this</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn} onPress={onSwap}>
            <Text style={styles.ghostBtnLabel}>Swap</Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    marginBottom: 10,
    gap: 10,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rank: {
    ...type.caption,
    color: colors.ink,
  },
  meta: {
    ...type.caption,
    color: colors.ink,
  },
  title: {
    fontFamily: 'Signifier-Regular',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  titleSmall: {
    fontFamily: 'Sohne-Buch',
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.1,
    color: colors.ink,
  },
  reason: {
    ...type.bodyItalic,
    color: colors.ink,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnLabel: {
    ...type.button,
    color: colors.base,
  },
  ghostBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnLabel: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 14,
    color: colors.ink,
  },
});
