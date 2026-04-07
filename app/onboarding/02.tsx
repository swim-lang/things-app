import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../../design/theme';
import { OnboardingProgress } from '../../components/OnboardingProgress';

const EXAMPLES = [
  '"okay so I need to sort the mail..."',
  '"text Mara back about Saturday..."',
  '"and I should probably water the plants"',
];

export default function Onboarding02() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable hitSlop={10} onPress={() => router.back()}>
            <Text style={styles.back}>← back</Text>
          </Pressable>
          <OnboardingProgress step={2} />
        </View>

        <View style={styles.heroBlock}>
          <Text style={styles.label}>// step 02 · capture</Text>
          <Text style={styles.hero}>Tell me three{'\n'}things on{'\n'}your mind.</Text>
          <Text style={styles.sub}>
            Don't think. Just talk. I'll sort the details — time, place, effort — so you don't have to.
          </Text>
        </View>

        <View style={styles.examplesBlock}>
          <Text style={styles.examplesLabel}>// examples</Text>
          {EXAMPLES.map((ex, i) => (
            <View key={i} style={styles.exampleCard}>
              <Text style={styles.exampleText}>{ex}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={() => router.push('/onboarding/03')}>
            <View style={styles.clayDot} />
            <Text style={styles.primaryBtnLabel}>Hold to speak</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn} onPress={() => router.push('/onboarding/03')}>
            <Text style={styles.ghostBtnLabel}>Skip for now</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  scroll: { flexGrow: 1, paddingBottom: spacing.xxxl },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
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
    fontSize: 40,
    lineHeight: 40,
    letterSpacing: -0.8,
    color: colors.ink,
  },
  sub: {
    fontFamily: 'Sohne-Buch',
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 6,
  },

  examplesBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    gap: 8,
  },
  examplesLabel: { ...type.label, color: colors.muted, marginBottom: 4 },
  exampleCard: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  exampleText: {
    fontFamily: 'Signifier-Regular',
    fontStyle: 'italic',
    fontSize: 15,
    color: colors.muted,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    gap: 12,
    marginTop: 'auto',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 18,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  clayDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.clay,
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 16,
    color: colors.base,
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
});
