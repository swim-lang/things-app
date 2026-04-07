import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { TabBar } from '../components/TabBar';
import { RewardCard } from '../components/RewardCard';
import { nextUp, smallRewards, mediumRewards, bigReward } from '../data/mockRewards';

export default function Rewards() {
  const router = useRouter();
  const openEdit = () => router.push('/edit-reward');
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.heroBlock}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>// the vault</Text>
            <Pressable onPress={openEdit} hitSlop={10}>
              <Text style={styles.addLink}>+ add reward</Text>
            </Pressable>
          </View>
          <Text style={styles.hero}>What you're{'\n'}working toward.</Text>
        </View>

        {/* Next up card */}
        <Pressable style={styles.nextUpWrap} onPress={openEdit}>
          <View style={styles.nextUpCard}>
            <View style={styles.nextUpHead}>
              <Text style={styles.nextUpLabel}>// next up</Text>
              <Text style={styles.nextUpCount}>{nextUp.progress} / {nextUp.cost} marks</Text>
            </View>
            <Text style={styles.nextUpName}>{nextUp.name}</Text>
            <View style={styles.progressBar}>
              {Array.from({ length: nextUp.cost }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.progressSegment,
                    i < nextUp.progress
                      ? styles.progressSegmentFilled
                      : styles.progressSegmentEmpty,
                  ]}
                />
              ))}
            </View>
            <Text style={styles.nextUpSub}>One more start and it's yours.</Text>
          </View>
        </Pressable>

        {/* Small tier */}
        <TierHeader title="Small" meta="5 marks each" count="03" />
        <View style={styles.sectionBlock}>
          {smallRewards.map((r) => (
            <RewardCard key={r.id} reward={r} onPress={openEdit} />
          ))}
        </View>

        {/* Medium tier */}
        <TierHeader title="Medium" meta="15 marks each" count="02" />
        <View style={styles.sectionBlock}>
          {mediumRewards.map((r) => (
            <RewardCard key={r.id} reward={r} onPress={openEdit} />
          ))}
        </View>

        {/* Big tier */}
        <TierHeader title="Big" meta="40 marks" count="01" />
        <View style={styles.sectionBlock}>
          <Pressable style={styles.bigCard} onPress={openEdit}>
            <View style={styles.bigHead}>
              <Text style={styles.bigLabel}>// saving for</Text>
              <Text style={styles.bigProgress}>{bigReward.progress} / {bigReward.cost}</Text>
            </View>
            <Text style={styles.bigName}>{bigReward.name}</Text>
            <View style={styles.bigBarTrack}>
              <View style={[styles.bigBarFill, { flex: bigReward.progress }]} />
              <View style={[styles.bigBarEmpty, { flex: bigReward.cost - bigReward.progress }]} />
            </View>
            <Text style={styles.bigNote}>{bigReward.note}</Text>
          </Pressable>
        </View>
      </ScrollView>

      <TabBar active="Rewards" />
    </SafeAreaView>
  );
}

function TierHeader({ title, meta, count }: { title: string; meta: string; count: string }) {
  return (
    <View style={styles.tierHead}>
      <View style={styles.tierHeadLeft}>
        <Text style={styles.tierTitle}>{title}</Text>
        <Text style={styles.tierMeta}>{meta}</Text>
      </View>
      <Text style={styles.tierCount}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { paddingBottom: spacing.lg },
  addLink: { ...type.label, color: colors.muted },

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
  heroLabel: { ...type.label, color: colors.muted },
  hero: { ...type.hero, color: colors.ink },

  nextUpWrap: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
  nextUpCard: {
    padding: 20,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 12,
  },
  nextUpHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextUpLabel: { ...type.label, color: colors.ink },
  nextUpCount: { ...type.meta, color: colors.ink },
  nextUpName: {
    fontFamily: 'Signifier-Regular',
    fontSize: 26,
    lineHeight: 28,
    letterSpacing: -0.4,
    color: colors.ink,
  },
  progressBar: { flexDirection: 'row', gap: 6, marginTop: 4 },
  progressSegment: { flex: 1, height: 8 },
  progressSegmentFilled: { backgroundColor: colors.ink },
  progressSegmentEmpty: {
    backgroundColor: colors.base,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  nextUpSub: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 12,
    color: colors.ink,
  },

  tierHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: 10,
    marginBottom: 10,
    marginHorizontal: 0,
    borderBottomWidth: 0,
  },
  tierHeadLeft: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  tierTitle: { ...type.sectionHead, color: colors.ink },
  tierMeta: { ...type.caption, color: colors.muted },
  tierCount: { ...type.caption, color: colors.muted },
  sectionBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },

  bigCard: {
    padding: 18,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  bigHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bigLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 9,
    letterSpacing: 0.6,
    color: colors.sage,
    textTransform: 'uppercase',
  },
  bigProgress: { ...type.meta, color: colors.base, fontSize: 10 },
  bigName: {
    fontFamily: 'Signifier-Regular',
    fontSize: 22,
    lineHeight: 24,
    color: colors.base,
  },
  bigBarTrack: {
    flexDirection: 'row',
    height: 5,
    marginTop: 4,
    gap: 3,
  },
  bigBarFill: { backgroundColor: colors.clay },
  bigBarEmpty: { backgroundColor: colors.inkSoft },
  bigNote: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 11,
    color: colors.muted,
  },
});
