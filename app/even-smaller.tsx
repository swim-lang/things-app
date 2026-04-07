import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { useStore } from '../lib/store';
import { haptics } from '../lib/haptics';
import { useSafeBack } from '../lib/useSafeBack';

export default function EvenSmaller() {
  const router = useRouter();
  const safeBack = useSafeBack('/start');
  const { earnMark, marks } = useStore();

  const handleStoodUp = () => {
    haptics.earnedMark();
    earnMark('t1', 'Sort the mail pile (stood up)');
    if ((marks + 1) % 5 === 0) haptics.rewardUnlocked();
    router.push('/you-started');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={safeBack} hitSlop={10}>
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backLabel}>back</Text>
          </Pressable>
          <Text style={styles.topLabel}>// one rung lower</Text>
          <Pressable hitSlop={10} onPress={() => router.push('/')}>
            <Text style={styles.notNow}>not now</Text>
          </Pressable>
        </View>

        <View style={styles.wasBlock}>
          <View style={styles.wasRow}>
            <View style={styles.claySquare} />
            <Text style={styles.wasLabel}>was</Text>
          </View>
          <Text style={styles.wasName}>Walk to the counter. Pick it up.</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.heroBlock}>
          <Text style={styles.heroLabel}>// the smallest thing</Text>
          <Text style={styles.hero}>Just stand{'\n'}up.</Text>
        </View>

        <View style={styles.permissionBlock}>
          <Text style={styles.permission}>
            You don't have to walk anywhere. You don't have to touch the mail. Feet on the floor, body upright. That's the whole thing.
          </Text>
        </View>

        <View style={styles.noShameWrap}>
          <View style={styles.noShameCard}>
            <Text style={styles.noShameText}>
              No shame in starting here. This is where a lot of people begin.
            </Text>
          </View>
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={handleStoodUp}>
            <Text style={styles.primaryBtnLabel}>I stood up →</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn}>
            <Text style={styles.ghostBtnLabel}>Even smaller still</Text>
          </Pressable>
        </View>

        <View style={styles.footnote}>
          <View style={styles.footDot} />
          <Text style={styles.footNote}>standing up still earns 1 mark</Text>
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
  backArrow: { fontFamily: 'Sohne-Buch', fontSize: 12, color: colors.ink },
  backLabel: { ...type.label, color: colors.ink, fontSize: 10 },
  topLabel: { ...type.label, color: colors.muted },
  notNow: { ...type.label, color: colors.muted },

  wasBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: 6,
  },
  wasRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  claySquare: {
    width: 8,
    height: 8,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  wasLabel: { ...type.label, color: colors.muted },
  wasName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 14,
    color: colors.muted,
    textDecorationLine: 'line-through',
    textDecorationColor: colors.mutedBorder,
  },

  divider: {
    height: borders.standard,
    backgroundColor: colors.ink,
    marginHorizontal: spacing.xl,
  },

  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl + 10,
    paddingBottom: spacing.sm,
    gap: 14,
  },
  heroLabel: { ...type.label, color: colors.clay },
  hero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 46,
    lineHeight: 46,
    letterSpacing: -1,
    color: colors.ink,
  },

  permissionBlock: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  permission: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
  },

  noShameWrap: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  noShameCard: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.butter,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  noShameText: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 12,
    color: colors.ink,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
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
    borderColor: colors.muted,
    alignItems: 'center',
  },
  ghostBtnLabel: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
  },

  footnote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  footDot: {
    width: 6,
    height: 6,
    backgroundColor: colors.clay,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  footNote: { ...type.caption, color: colors.muted, textTransform: 'uppercase' },
});
