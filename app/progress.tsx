import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors, spacing, borders, type } from '../design/theme';
import { TabBar } from '../components/TabBar';
import { haptics } from '../lib/haptics';

type Period = 'week' | 'month' | 'all';

const DATASETS: Record<Period, {
  barHeights: number[];
  barLabels: string[];
  total: number;
  label: string;
  range: string;
  highlightIndex: number;
  note: string;
  started: number;
  rested: number;
  totalStarts: number;
}> = {
  week: {
    barHeights: [22, 40, 60, 11, 0, 50, 32],
    barLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    total: 14,
    label: '// week 14 · apr 1 – 6',
    range: 'This week',
    highlightIndex: 2,
    note: "Friday was quiet. That's allowed.",
    started: 22,
    rested: 8,
    totalStarts: 61,
  },
  month: {
    barHeights: [28, 45, 32, 60, 38, 50, 35, 42, 58, 30, 25, 48],
    barLabels: ['W1', 'W2', 'W3', 'W4', 'W1', 'W2', 'W3', 'W4', 'W1', 'W2', 'W3', 'W4'],
    total: 47,
    label: '// last 30 days',
    range: 'This month',
    highlightIndex: 8,
    note: 'Week 3 was the quiet one. No need to chase it.',
    started: 22,
    rested: 8,
    totalStarts: 61,
  },
  all: {
    barHeights: [15, 22, 35, 48, 40, 55, 62, 58],
    barLabels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A'],
    total: 192,
    label: '// since you began',
    range: 'All time',
    highlightIndex: 6,
    note: 'Slow start, and that was fine.',
    started: 76,
    rested: 24,
    totalStarts: 192,
  },
};

// 30-day grid: mix of started (ink), big day (clay), rest (empty)
const MONTH_CELLS: ('started' | 'big' | 'rest')[] = [
  'started', 'started', 'rest', 'started', 'big', 'started', 'rest',
  'started', 'rest', 'started', 'started', 'started', 'rest', 'started',
  'big', 'started', 'started', 'rest', 'started', 'rest', 'started',
  'started', 'started', 'big', 'started', 'rest', 'started', 'started',
  'started', 'started',
];

export default function Progress() {
  const [period, setPeriod] = useState<Period>('week');
  const ds = DATASETS[period];

  const onPeriod = (p: Period) => {
    haptics.tick();
    setPeriod(p);
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.heroBlock}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>{ds.label}</Text>
            <View style={styles.periodRow}>
              {(['week', 'month', 'all'] as const).map((p) => {
                const active = p === period;
                return (
                  <Pressable
                    key={p}
                    onPress={() => onPeriod(p)}
                    style={[styles.periodChip, active && styles.periodChipActive]}
                  >
                    <Text style={active ? styles.periodLabelActive : styles.periodLabel}>
                      {p}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <Text style={styles.hero}>Patterns,{'\n'}not pressure.</Text>
        </View>

        {/* Starts this period card */}
        <View style={styles.cardWrap}>
          <View style={styles.weekCard}>
            <View style={styles.weekHead}>
              <Text style={styles.weekLabel}>// starts · {period}</Text>
              <Text style={styles.weekCount}>{ds.total} total</Text>
            </View>
            <View style={styles.bigNumberRow}>
              <Text style={styles.bigNumber}>{ds.total}</Text>
              <Text style={styles.bigNumberSub}>things started</Text>
            </View>

            <View style={styles.chartRow}>
              {ds.barHeights.map((h, i) => (
                <View key={i} style={styles.chartCol}>
                  {h > 0 ? (
                    <View
                      style={[
                        styles.bar,
                        { height: h, backgroundColor: i === ds.highlightIndex ? colors.clay : colors.ink },
                      ]}
                    />
                  ) : (
                    <View style={styles.barZero} />
                  )}
                  <Text style={styles.chartDay}>{ds.barLabels[i]}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.weekNote}>{ds.note}</Text>
          </View>
        </View>

        {/* What you noticed */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>What you noticed</Text>
          <Text style={styles.sectionCount}>03</Text>
        </View>

        <View style={styles.cardWrap}>
          {/* Pattern — sage */}
          <View style={[styles.patternCard, { backgroundColor: colors.sage }]}>
            <Text style={styles.patternLabel}>// pattern · 01</Text>
            <Text style={styles.patternTitle}>You start more easily in the morning.</Text>
            <Text style={styles.patternBody}>
              9 of your 14 starts this week happened before noon. Afternoons are harder — that's worth knowing, not fixing.
            </Text>
            <View style={styles.patternBar}>
              <View style={[styles.patternBarFill, { flex: 2 }]} />
              <View style={[styles.patternBarEmpty, { flex: 1 }]} />
            </View>
            <View style={styles.patternBarLabels}>
              <Text style={styles.patternBarLabel}>morning · 64%</Text>
              <Text style={styles.patternBarLabel}>evening · 36%</Text>
            </View>
          </View>

          {/* Finally done — white */}
          <View style={[styles.patternCard, { backgroundColor: colors.surface, marginTop: 10 }]}>
            <Text style={[styles.patternLabel, { color: colors.muted }]}>// finally done · 02</Text>
            <Text style={styles.patternTitle}>Things you'd been circling.</Text>
            <View style={styles.doneRow}>
              <View style={styles.doneMarker} />
              <Text style={styles.doneName}>Called the dentist</Text>
              <Text style={styles.doneWhen}>avoided 11d</Text>
            </View>
            <View style={styles.doneRow}>
              <View style={styles.doneMarker} />
              <Text style={styles.doneName}>Sorted the tax folder</Text>
              <Text style={styles.doneWhen}>avoided 6d</Text>
            </View>
          </View>

          {/* Sweet spot — butter */}
          <View style={[styles.patternCard, { backgroundColor: colors.butter, marginTop: 10 }]}>
            <Text style={styles.patternLabel}>// sweet spot · 03</Text>
            <Text style={styles.patternTitle}>Low energy · home · 15 minutes.</Text>
            <Text style={styles.patternBody}>
              This combo worked 8 out of 8 times. The app is leaning into it.
            </Text>
          </View>
        </View>

        {/* The long view */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>The long view</Text>
          <Text style={styles.sectionCount}>last 30 days</Text>
        </View>
        <View style={styles.cardWrap}>
          <View style={styles.longCard}>
            <View style={styles.gridWrap}>
              {MONTH_CELLS.map((c, i) => (
                <View
                  key={i}
                  style={[
                    styles.gridCell,
                    c === 'started' && { backgroundColor: colors.ink },
                    c === 'big' && { backgroundColor: colors.clay },
                    c === 'rest' && {
                      backgroundColor: colors.base,
                      borderWidth: 1,
                      borderColor: colors.mutedBorder,
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendSwatch, { backgroundColor: colors.ink }]} />
                <Text style={styles.legendLabel}>started</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendSwatch, { backgroundColor: colors.clay }]} />
                <Text style={styles.legendLabel}>big day</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendSwatch,
                    { backgroundColor: colors.base, borderWidth: 1, borderColor: colors.mutedBorder },
                  ]}
                />
                <Text style={styles.legendLabel}>rest</Text>
              </View>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statCol}>
                <Text style={styles.statLabel}>active days</Text>
                <Text style={styles.statNumber}>22</Text>
              </View>
              <View style={styles.statCol}>
                <Text style={styles.statLabel}>rest days</Text>
                <Text style={styles.statNumber}>8</Text>
              </View>
              <View style={styles.statCol}>
                <Text style={styles.statLabel}>total starts</Text>
                <Text style={styles.statNumber}>61</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <TabBar active="Progress" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { paddingBottom: spacing.lg },

  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: spacing.sm,
  },
  periodRow: { flexDirection: 'row', gap: 4 },
  periodChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.muted,
  },
  periodChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  periodLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 9,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  periodLabelActive: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 9,
    color: colors.base,
    textTransform: 'uppercase',
  },

  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  heroLabel: { ...type.label, color: colors.muted },
  hero: { ...type.hero, color: colors.ink },

  cardWrap: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  weekCard: {
    padding: 20,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 14,
  },
  weekHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  weekLabel: { ...type.label, color: colors.muted },
  weekCount: { ...type.meta, color: colors.muted },
  bigNumberRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  bigNumber: {
    fontFamily: 'Signifier-Regular',
    fontSize: 68,
    lineHeight: 60,
    color: colors.ink,
  },
  bigNumberSub: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 72,
    marginTop: 4,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    height: 72,
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
  },
  barZero: {
    width: '100%',
    height: 0,
    borderBottomWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.muted,
  },
  chartDay: {
    ...type.caption,
    color: colors.muted,
    textTransform: 'none',
  },
  weekNote: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 12,
    color: colors.muted,
    borderTopWidth: 1,
    borderTopColor: colors.base,
    paddingTop: 12,
  },

  sectionHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: 12,
  },
  sectionTitle: { ...type.sectionHead, color: colors.ink },
  sectionCount: { ...type.caption, color: colors.muted },

  patternCard: {
    padding: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  patternLabel: { ...type.caption, color: colors.ink, textTransform: 'uppercase' },
  patternTitle: {
    fontFamily: 'Signifier-Regular',
    fontSize: 19,
    lineHeight: 22,
    color: colors.ink,
  },
  patternBody: {
    fontFamily: 'Sohne-Buch',
    fontSize: 12,
    lineHeight: 17,
    color: colors.ink,
  },
  patternBar: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
    height: 6,
  },
  patternBarFill: { backgroundColor: colors.ink },
  patternBarEmpty: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  patternBarLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  patternBarLabel: { ...type.caption, color: colors.ink },

  doneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 4,
  },
  doneMarker: {
    width: 6,
    height: 6,
    backgroundColor: colors.clay,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  doneName: {
    flex: 1,
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.ink,
  },
  doneWhen: {
    ...type.caption,
    color: colors.muted,
  },

  longCard: {
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 14,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  gridCell: {
    width: 14,
    height: 14,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.base,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendSwatch: {
    width: 8,
    height: 8,
  },
  legendLabel: { ...type.caption, color: colors.muted },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 4,
  },
  statCol: { gap: 2 },
  statLabel: { ...type.caption, color: colors.muted, textTransform: 'uppercase' },
  statNumber: {
    fontFamily: 'Signifier-Regular',
    fontSize: 26,
    lineHeight: 26,
    color: colors.ink,
  },
});
