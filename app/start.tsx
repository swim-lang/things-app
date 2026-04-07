import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { colors, spacing, borders, type } from '../design/theme';
import { useStore } from '../lib/store';
import { haptics } from '../lib/haptics';
import { useSafeBack } from '../lib/useSafeBack';

export default function StartMode() {
  const router = useRouter();
  const safeBack = useSafeBack();
  const { earnMark, marks } = useStore();
  const [timerOn, setTimerOn] = useState(false);

  const handleStarted = () => {
    haptics.earnedMark();
    earnMark('t1', 'Sort the mail pile on the counter');
    if ((marks + 1) % 5 === 0) haptics.rewardUnlocked();
    router.push('/you-started');
  };

  const nextRewardIn = Math.max(0, 5 - ((marks + 1) % 5 || 5));

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={safeBack} hitSlop={10}>
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backLabel}>back</Text>
          </Pressable>
          <Text style={styles.modeLabel}>// start mode</Text>
          <Pressable hitSlop={10} onPress={() => router.push('/')}>
            <Text style={styles.notNow}>not now</Text>
          </Pressable>
        </View>

        {/* The task */}
        <View style={styles.taskHeader}>
          <View style={styles.taskHeaderRow}>
            <View style={styles.claySquare} />
            <Text style={styles.taskHeaderLabel}>the task</Text>
          </View>
          <Text style={styles.taskName}>Sort the mail pile on the counter</Text>
        </View>

        <View style={styles.divider} />

        {/* Hero first move */}
        <View style={styles.firstMoveBlock}>
          <Text style={styles.moveLabel}>// your first move</Text>
          <Text style={styles.moveHero}>
            Walk to the counter.{'\n'}Pick it up.{'\n'}That's it.
          </Text>
        </View>

        {/* Permission copy */}
        <View style={styles.permissionBlock}>
          <Text style={styles.permission}>
            You don't have to sort it yet. You don't have to finish it. Just get it in your hands.
          </Text>
        </View>

        {/* Optional timer */}
        <View style={styles.timerBlock}>
          <Text style={styles.timerLabel}>// optional anchor</Text>
          <Pressable
            style={styles.timerCard}
            onPress={() => setTimerOn((v) => !v)}
          >
            <View style={styles.timerCardText}>
              <Text style={styles.timerTitle}>A soft 5 minutes</Text>
              <Text style={styles.timerSub}>No alarm. No buzz. Just a gentle mark.</Text>
            </View>
            <View style={styles.timerToggleRow}>
              <View style={[styles.timerDot, timerOn && { backgroundColor: colors.ink }]} />
              <Text style={styles.timerState}>{timerOn ? 'on' : 'off'}</Text>
            </View>
          </Pressable>
        </View>

        {/* Buttons */}
        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={handleStarted}>
            <Text style={styles.primaryBtnLabel}>I started →</Text>
          </Pressable>
          <Pressable
            style={styles.ghostBtn}
            onPress={() => router.push('/even-smaller')}
          >
            <Text style={styles.ghostBtnLabel}>Something even smaller</Text>
          </Pressable>
        </View>

        {/* Footnote */}
        <View style={styles.footnote}>
          <View style={styles.footDot} />
          <Text style={styles.footNote}>
            {nextRewardIn === 0
              ? 'starting earns 1 mark · reward ready'
              : `starting earns 1 mark · small reward in ${nextRewardIn}`}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { paddingBottom: spacing.xxl },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  backArrow: {
    fontFamily: 'Sohne-Buch',
    fontSize: 12,
    color: colors.ink,
  },
  backLabel: {
    ...type.label,
    color: colors.ink,
    fontSize: 10,
  },
  modeLabel: { ...type.label, color: colors.muted },
  notNow: { ...type.label, color: colors.muted },

  taskHeader: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    gap: 6,
  },
  taskHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  claySquare: {
    width: 8,
    height: 8,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  taskHeaderLabel: { ...type.label, color: colors.muted },
  taskName: {
    ...type.body,
    fontSize: 15,
    color: colors.muted,
    lineHeight: 20,
  },

  divider: {
    height: borders.standard,
    backgroundColor: colors.ink,
    marginHorizontal: spacing.xl,
  },

  firstMoveBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.sm,
    gap: spacing.md,
  },
  moveLabel: { ...type.label, color: colors.muted },
  moveHero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: -0.9,
    color: colors.ink,
  },

  permissionBlock: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  permission: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 14,
    lineHeight: 20,
    color: colors.ink,
  },

  timerBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: 12,
  },
  timerLabel: { ...type.label, color: colors.muted },
  timerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  timerCardText: { flex: 1, gap: 3 },
  timerTitle: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 14,
    color: colors.ink,
  },
  timerSub: {
    fontFamily: 'Sohne-Buch',
    fontSize: 11,
    color: colors.muted,
  },
  timerToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timerDot: {
    width: 10,
    height: 10,
    backgroundColor: colors.base,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    borderRadius: 999,
  },
  timerState: { ...type.caption, color: colors.muted },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    gap: 10,
  },
  primaryBtn: {
    paddingVertical: 20,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 17,
    color: colors.base,
    letterSpacing: -0.2,
  },
  ghostBtn: {
    paddingVertical: 14,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
  },
  ghostBtnLabel: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 14,
    color: colors.ink,
  },

  footnote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  footDot: {
    width: 6,
    height: 6,
    backgroundColor: colors.clay,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  footNote: {
    ...type.caption,
    color: colors.muted,
    textTransform: 'uppercase',
  },
});
