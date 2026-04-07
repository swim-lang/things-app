import { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { TabBar } from '../components/TabBar';
import { TaskRow } from '../components/TaskRow';
import { libraryGroups } from '../data/mockLibrary';
import { haptics } from '../lib/haptics';
import { useStore } from '../lib/store';

const FILTERS = ['all', 'home', 'phone', 'out', 'desk'] as const;
type Filter = (typeof FILTERS)[number];

export default function Tasks() {
  const router = useRouter();
  const { tasks } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const totalCount = tasks.length || libraryGroups.reduce((n, g) => n + g.tasks.length, 0);

  const filteredGroups = useMemo(() => {
    if (filter === 'all') return libraryGroups;
    return libraryGroups
      .map((g) => ({ ...g, tasks: g.tasks.filter((t) => t.context === filter) }))
      .filter((g) => g.tasks.length > 0);
  }, [filter]);

  const pickFilter = (f: Filter) => {
    haptics.tick();
    setFilter(f);
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.heroBlock}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>// {totalCount} items</Text>
            <Pressable onPress={() => router.push('/settings')} hitSlop={10}>
              <View style={styles.avatar} />
            </Pressable>
          </View>
          <Text style={styles.hero}>Everything{'\n'}on your mind.</Text>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <Pressable
                key={f}
                onPress={() => pickFilter(f)}
                style={[
                  styles.filter,
                  active
                    ? { backgroundColor: colors.ink }
                    : { borderWidth: borders.standard, borderColor: colors.ink },
                ]}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    { color: active ? colors.base : colors.ink },
                  ]}
                >
                  {f}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Sections */}
        {filteredGroups.map((group) => (
          <View key={group.key} style={styles.groupBlock}>
            <View style={styles.groupHead}>
              <View style={styles.groupHeadLeft}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                <Text style={styles.groupCount}>
                  {String(group.tasks.length).padStart(2, '0')}
                </Text>
              </View>
              <Text style={styles.groupSubtitle}>{group.subtitle}</Text>
            </View>
            {group.tasks.map((t, i) => (
              <TaskRow
                key={t.id}
                task={t}
                variant={group.variant}
                featured={group.key === 'caught' && i === 0}
                onPress={() => router.push('/edit-task')}
              />
            ))}
            {group.key === 'home' && filter === 'all' && (
              <Text style={styles.showMore}>show 5 more ↓</Text>
            )}
          </View>
        ))}

        {filteredGroups.length === 0 && (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyText}>Nothing in this context yet.</Text>
          </View>
        )}

        {/* Capture buttons */}
        <View style={styles.captureRow}>
          <Pressable style={styles.voiceBtn} onPress={() => router.push('/voice')}>
            <View style={styles.voiceDot} />
            <Text style={styles.voiceLabel}>Capture by voice</Text>
          </Pressable>
          <Pressable style={styles.typeBtn} onPress={() => router.push('/edit-task')}>
            <Text style={styles.typeLabel}>+ type</Text>
          </Pressable>
        </View>
      </ScrollView>

      <TabBar active="Tasks" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { paddingBottom: spacing.lg },
  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: spacing.sm,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: colors.sage,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  heroLabel: { ...type.label, color: colors.muted },
  hero: { ...type.hero, color: colors.ink },
  filterRow: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    gap: 8,
  },
  filter: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
  },
  filterLabel: { ...type.chip, fontSize: 10 },
  groupBlock: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg },
  groupHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginBottom: 10,
    borderBottomWidth: borders.standard,
    borderBottomColor: colors.ink,
  },
  groupHeadLeft: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  groupTitle: { ...type.sectionHead, color: colors.ink },
  groupCount: { ...type.caption, color: colors.muted },
  groupSubtitle: { ...type.caption, color: colors.muted },
  showMore: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
    textTransform: 'uppercase',
    paddingVertical: 10,
  },
  emptyBlock: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 13,
    color: colors.muted,
  },
  captureRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    paddingTop: 8,
    gap: 12,
    justifyContent: 'center',
  },
  voiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.ink,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  voiceDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.clay,
  },
  voiceLabel: {
    ...type.button,
    color: colors.base,
    fontSize: 14,
  },
  typeBtn: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  typeLabel: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 14,
    color: colors.ink,
  },
});
