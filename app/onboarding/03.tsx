import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../../design/theme';
import { OnboardingProgress } from '../../components/OnboardingProgress';

interface TierProps {
  tier: string;
  marks: string;
  frequency: string;
  value: string;
  hint: string;
  bg: string;
  dark?: boolean;
}

function TierRow({ tier, marks, frequency, value, hint, bg, dark }: TierProps) {
  const titleColor = dark ? colors.base : colors.ink;
  const metaColor = dark ? colors.muted : colors.muted;
  const divColor = dark ? colors.inkSoft : colors.ink;

  return (
    <View style={[styles.tierCard, { backgroundColor: bg }]}>
      <View style={styles.tierHead}>
        <View style={styles.tierHeadLeft}>
          <Text style={[styles.tierTitle, { color: titleColor }]}>{tier}</Text>
          <Text style={[styles.tierMarks, { color: metaColor }]}>{marks}</Text>
        </View>
        <Text style={[styles.tierFreq, { color: metaColor }]}>{frequency}</Text>
      </View>
      <View style={{ borderBottomWidth: borders.standard, borderBottomColor: divColor, paddingBottom: 10 }}>
        <Text style={[styles.tierValue, { color: titleColor }]}>{value}</Text>
      </View>
      <Text style={styles.tierHint}>{hint}</Text>
    </View>
  );
}

export default function Onboarding03() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable hitSlop={10} onPress={() => router.back()}>
            <Text style={styles.back}>← back</Text>
          </Pressable>
          <OnboardingProgress step={3} />
        </View>

        <View style={styles.heroBlock}>
          <Text style={styles.label}>// step 03 · rewards</Text>
          <Text style={styles.hero}>What would{'\n'}actually feel{'\n'}good to earn?</Text>
          <Text style={styles.sub}>
            Pick one for each tier. You can change them later. No points, no badges — just things you already like.
          </Text>
        </View>

        <View style={styles.tiersWrap}>
          <TierRow
            tier="Small"
            marks="5 marks"
            frequency="weekly"
            value="Coffee from the good place"
            hint='try: "a walk with no podcast" · "new pen"'
            bg={colors.surface}
          />
          <TierRow
            tier="Medium"
            marks="15 marks"
            frequency="monthly"
            value="Takeout from Ishin"
            hint='try: "that record" · "massage"'
            bg={colors.sage}
          />
          <TierRow
            tier="Big"
            marks="40 marks"
            frequency="no rush"
            value="Weekend trip to the coast"
            hint='try: "camera lens" · "a tattoo"'
            bg={colors.ink}
            dark
          />
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={() => router.push('/onboarding/04')}>
            <Text style={styles.primaryBtnLabel}>Save & continue →</Text>
          </Pressable>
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
    paddingBottom: spacing.xxl,
  },
  back: { ...type.label, color: colors.muted },

  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: 12,
  },
  label: { ...type.label, color: colors.muted },
  hero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 38,
    lineHeight: 38,
    letterSpacing: -0.7,
    color: colors.ink,
  },
  sub: {
    fontFamily: 'Sohne-Buch',
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 6,
  },

  tiersWrap: {
    paddingHorizontal: spacing.xl,
    gap: 12,
    paddingBottom: spacing.lg,
  },
  tierCard: {
    padding: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  tierHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  tierHeadLeft: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  tierTitle: {
    fontFamily: 'Signifier-Regular',
    fontSize: 18,
  },
  tierMarks: { ...type.caption },
  tierFreq: { ...type.caption },
  tierValue: {
    fontFamily: 'Sohne-Buch',
    fontSize: 16,
    paddingVertical: 2,
  },
  tierHint: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 11,
    color: colors.mutedBorder,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    marginTop: 'auto',
  },
  primaryBtn: {
    paddingVertical: 18,
    backgroundColor: colors.ink,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 16,
    color: colors.base,
  },
});
