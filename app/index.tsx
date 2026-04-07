import { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { CheckInRow } from '../components/CheckInRow';
import { SuggestionCard } from '../components/SuggestionCard';
import { TabBar } from '../components/TabBar';
import { useStore } from '../lib/store';
import { haptics } from '../lib/haptics';
import { suggestFor } from '../lib/suggest';

export default function Today() {
  const router = useRouter();
  const { checkIn, setCheckIn, tasks } = useStore();

  // Swap offset — bumps the top suggestion to the next alternative.
  const [swapOffset, setSwapOffset] = useState(0);

  const onEnergy = (v: string) => {
    haptics.tick();
    setCheckIn({ energy: v as any });
    setSwapOffset(0);
  };
  const onTime = (v: string) => {
    haptics.tick();
    setCheckIn({ time: v as any });
    setSwapOffset(0);
  };
  const onWhere = (v: string) => {
    haptics.tick();
    setCheckIn({ where: v as any });
    setSwapOffset(0);
  };

  // Compute suggestions from the real task library based on current check-in.
  const allMatches = useMemo(() => suggestFor(tasks, checkIn), [tasks, checkIn]);

  // Apply swap offset — wraps around when we run out of options.
  const suggestions = useMemo(() => {
    if (allMatches.length === 0) return [];
    const offset = swapOffset % allMatches.length;
    return [
      ...allMatches.slice(offset),
      ...allMatches.slice(0, offset),
    ].slice(0, 5).map((s, i) => ({ ...s, rank: (i + 1) as any }));
  }, [allMatches, swapOffset]);

  const handleSwap = () => {
    haptics.tick();
    setSwapOffset((i) => i + 1);
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroBlock}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>// good to see you</Text>
            <Pressable style={styles.heroTopRight} onPress={() => router.push('/settings')} hitSlop={10}>
              <Text style={styles.dateMeta}>mon · 04.06</Text>
              <View style={styles.avatar} />
            </Pressable>
          </View>
          <Text style={styles.hero}>What feels{'\n'}doable right{'\n'}now?</Text>
        </View>

        {/* Check-in */}
        <View style={styles.checkInBlock}>
          <CheckInRow
            label="Energy"
            selected={checkIn.energy}
            onSelect={onEnergy}
            options={[
              { value: 'low', label: 'low' },
              { value: 'med', label: 'med' },
              { value: 'high', label: 'high' },
            ]}
          />
          <CheckInRow
            label="Time"
            selected={checkIn.time}
            onSelect={onTime}
            options={[
              { value: '5', label: '5' },
              { value: '15', label: '15 min' },
              { value: '30+', label: '30+' },
            ]}
          />
          <CheckInRow
            label="Where"
            selected={checkIn.where}
            onSelect={onWhere}
            options={[
              { value: 'home', label: 'home' },
              { value: 'desk', label: 'desk' },
              { value: 'out', label: 'out' },
            ]}
          />
        </View>

        {/* Suggestions */}
        <Text style={[styles.sectionLabel, { paddingBottom: 12 }]}>
          // up to 5 things that might fit
        </Text>
        <View style={styles.suggestionsBlock}>
          {suggestions.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Nothing fits this check-in.</Text>
              <Text style={styles.emptyNote}>
                Try shifting the energy or time above — or capture a few things first.
              </Text>
            </View>
          ) : (
            suggestions.map((s, i) => (
              <SuggestionCard
                key={s.id}
                suggestion={s}
                featured={i === 0}
                onDo={() => router.push('/start')}
                onSwap={handleSwap}
              />
            ))
          )}
        </View>
      </ScrollView>

      <TabBar active="Today" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.base,
  },
  scroll: {
    paddingBottom: spacing.lg,
  },
  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 28,
    gap: spacing.sm,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: spacing.sm,
  },
  heroTopRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dateMeta: {
    ...type.meta,
    color: colors.muted,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: colors.sage,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  heroLabel: {
    ...type.label,
    color: colors.muted,
  },
  hero: {
    ...type.hero,
    color: colors.ink,
  },
  sectionLabel: {
    ...type.label,
    color: colors.muted,
    paddingHorizontal: spacing.xl,
  },
  checkInBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: 10,
    paddingBottom: spacing.lg,
  },
  sectionHeadRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: 12,
  },
  pickForMe: {
    ...type.caption,
    color: colors.muted,
  },
  suggestionsBlock: {
    paddingHorizontal: spacing.xl,
  },
  emptyCard: {
    padding: 20,
    borderWidth: borders.standard,
    borderColor: colors.mutedBorder,
    backgroundColor: colors.surface,
    gap: 6,
  },
  emptyTitle: {
    fontFamily: 'Signifier-Regular',
    fontSize: 18,
    color: colors.ink,
  },
  emptyNote: {
    ...type.bodyItalic,
    color: colors.muted,
  },
});
