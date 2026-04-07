import { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { useStore } from '../lib/store';

const HISTORY: { name: string; when: string }[] = [
  { name: 'Sort the mail pile', when: 'mon 9:48' },
  { name: 'Water the plants', when: 'sun 8:12' },
  { name: 'Text Mara back', when: 'sat 4:33' },
  { name: 'Wipe the bathroom counter', when: 'fri 7:20' },
  { name: 'Change the sheets', when: 'thu 11:02' },
];

export default function RewardClaimed() {
  const router = useRouter();
  const { resetMarks, markHistory } = useStore();

  // When user lands here, the reward is considered claimed — reset mark counter.
  useEffect(() => {
    resetMarks();
  }, [resetMarks]);

  const recentHistory = markHistory.slice(0, 5);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable hitSlop={10} onPress={() => router.push('/')}>
            <Text style={styles.closeLink}>← close</Text>
          </Pressable>
          <Text style={styles.topLabel}>// reward · 047</Text>
        </View>

        <View style={styles.heroWrap}>
          <View style={styles.heroCard}>
            <View style={styles.heroHead}>
              <Text style={styles.heroLabel}>// earned</Text>
              <Text style={styles.heroDate}>apr 06 · 9:49</Text>
            </View>
            <Text style={styles.heroName}>Coffee{'\n'}from the good place.</Text>
            <View style={styles.divider} />
            <Text style={styles.heroNote}>the oat latte, not the drip</Text>
          </View>
        </View>

        <View style={styles.historyWrap}>
          <View style={styles.historyCard}>
            <Text style={styles.historyLabel}>// how you got here</Text>
            {recentHistory.length > 0
              ? recentHistory.map((h, i) => (
                  <View key={`${h.taskId}-${i}`} style={styles.historyRow}>
                    <Text style={styles.historyName}>{h.taskName}</Text>
                    <Text style={styles.historyWhen}>
                      {new Date(h.timestamp).toLocaleDateString(undefined, {
                        weekday: 'short',
                      }).toLowerCase()}{' '}
                      {new Date(h.timestamp).toLocaleTimeString(undefined, {
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </Text>
                  </View>
                ))
              : HISTORY.map((h) => (
                  <View key={h.name} style={styles.historyRow}>
                    <Text style={styles.historyName}>{h.name}</Text>
                    <Text style={styles.historyWhen}>{h.when}</Text>
                  </View>
                ))}
          </View>
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={() => router.push('/')}>
            <Text style={styles.primaryBtnLabel}>Enjoy it. I mean it.</Text>
          </Pressable>
          <Text style={styles.footNote}>next small reward · 0 / 5 marks</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { paddingBottom: spacing.xxxl },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
  },
  closeLink: { ...type.label, color: colors.muted },
  topLabel: { ...type.label, color: colors.muted },

  heroWrap: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.xl },
  heroCard: {
    padding: spacing.xl,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: spacing.md,
  },
  heroHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabel: { ...type.label, color: colors.ink },
  heroDate: { ...type.meta, color: colors.ink },
  heroName: {
    fontFamily: 'Signifier-Regular',
    fontSize: 44,
    lineHeight: 42,
    letterSpacing: -0.8,
    color: colors.ink,
  },
  divider: {
    height: borders.standard,
    backgroundColor: colors.ink,
  },
  heroNote: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 13,
    color: colors.ink,
  },

  historyWrap: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.xxl },
  historyCard: {
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  historyLabel: { ...type.label, color: colors.muted },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  historyName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.ink,
  },
  historyWhen: {
    ...type.caption,
    color: colors.muted,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xxl,
    gap: 10,
  },
  primaryBtn: {
    paddingVertical: 18,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 16,
    color: colors.base,
  },
  footNote: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
    textTransform: 'uppercase',
    paddingTop: 4,
  },
});
