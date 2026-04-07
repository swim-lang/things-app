import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../../design/theme';
import { OnboardingProgress } from '../../components/OnboardingProgress';

export default function Onboarding01() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.topBar}>
        <View style={{ flex: 1 }} />
        <OnboardingProgress step={1} />
      </View>

      <View style={styles.heroBlock}>
        <Text style={styles.label}>// welcome to things</Text>
        <Text style={styles.hero}>You know{'\n'}what to do.</Text>
        <Text style={styles.heroItalic}>The hard part{'\n'}is starting.</Text>
        <Text style={styles.sub}>
          Things is a small, quiet app for people who freeze when it's time to begin. No streaks. No guilt. Just the next small move.
        </Text>
      </View>

      <View style={styles.buttonBlock}>
        <Pressable style={styles.primaryBtn} onPress={() => router.push('/onboarding/02')}>
          <Text style={styles.primaryBtnLabel}>Begin →</Text>
        </Pressable>
        <Text style={styles.footNote}>takes about 60 seconds</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  brandLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  brandMark: {
    width: 12,
    height: 12,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  brandWord: { ...type.brand, color: colors.ink },

  heroBlock: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 120,
    gap: 14,
  },
  label: { ...type.label, color: colors.muted, marginBottom: 6 },
  hero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 46,
    lineHeight: 45,
    letterSpacing: -1,
    color: colors.ink,
  },
  heroItalic: {
    fontFamily: 'Signifier-Regular',
    fontStyle: 'italic',
    fontSize: 46,
    lineHeight: 45,
    letterSpacing: -1,
    color: colors.clay,
  },
  sub: {
    fontFamily: 'Sohne-Buch',
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    maxWidth: 320,
    marginTop: spacing.lg,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    gap: 14,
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
  footNote: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
  },
});
