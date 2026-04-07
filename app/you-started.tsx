import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { useStore } from '../lib/store';
import { haptics } from '../lib/haptics';

export default function YouStarted() {
  const router = useRouter();
  const { marks } = useStore();
  const cost = 5;
  const progress = ((marks - 1) % cost) + 1; // include the mark just earned
  const rewardReady = marks > 0 && marks % cost === 0;

  const handleClaim = () => {
    haptics.rewardClaimed();
    router.push('/reward-claimed');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      {/* Hero (clay) */}
      <View style={styles.heroBlock}>
        <Text style={styles.heroLabel}>// 9:48 am · mark earned</Text>
        <Text style={styles.heroBig}>You{'\n'}started.</Text>
        <Text style={styles.heroItalic}>That counts.</Text>
      </View>

      {/* Next reward (ink footer) */}
      <View style={styles.footer}>
        <View style={styles.footerHead}>
          <Text style={styles.footerLabel}>// next reward</Text>
          <Text style={styles.footerProgress}>{progress} / {cost} marks</Text>
        </View>
        <Text style={styles.footerName}>
          Coffee from the good place down the street.
        </Text>
        <View style={styles.progressRow}>
          {Array.from({ length: cost }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.segment,
                i >= progress && styles.segmentEmpty,
              ]}
            />
          ))}
        </View>
        <Text style={styles.footerSub}>
          {rewardReady ? "It's yours. Go get it." : `${cost - progress} more to go.`}
        </Text>

        <View style={styles.buttonBlock}>
          {rewardReady ? (
            <Pressable style={styles.primaryBtn} onPress={handleClaim}>
              <Text style={styles.primaryBtnLabel}>Claim it →</Text>
            </Pressable>
          ) : (
            <Pressable style={styles.primaryBtn} onPress={() => router.push('/')}>
              <Text style={styles.primaryBtnLabel}>Back to Today →</Text>
            </Pressable>
          )}
          <Pressable onPress={() => router.push('/')} hitSlop={10}>
            <Text style={styles.notYet}>Not yet</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.clay },
  heroBlock: {
    flex: 1,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxxl + spacing.xxxl + spacing.xl,
    gap: 4,
  },
  heroLabel: {
    ...type.label,
    color: colors.ink,
    marginBottom: spacing.md,
  },
  heroBig: {
    fontFamily: 'Signifier-Regular',
    fontSize: 76,
    lineHeight: 68,
    letterSpacing: -1.4,
    color: colors.ink,
  },
  heroItalic: {
    fontFamily: 'Signifier-Regular',
    fontStyle: 'italic',
    fontSize: 30,
    lineHeight: 32,
    color: colors.ink,
    marginTop: 18,
  },

  footer: {
    backgroundColor: colors.ink,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: 14,
  },
  footerHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLabel: {
    ...type.label,
    color: colors.base,
  },
  footerProgress: {
    ...type.meta,
    color: colors.clay,
  },
  footerName: {
    fontFamily: 'Signifier-Regular',
    fontSize: 22,
    lineHeight: 24,
    color: colors.base,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
  },
  segment: {
    flex: 1,
    height: 8,
    backgroundColor: colors.clay,
  },
  segmentEmpty: {
    backgroundColor: 'transparent',
    borderWidth: borders.standard,
    borderColor: colors.clay,
  },
  footerSub: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 12,
    color: colors.sage,
  },

  buttonBlock: {
    gap: 10,
    paddingTop: spacing.md,
  },
  primaryBtn: {
    paddingVertical: 16,
    backgroundColor: colors.base,
    borderWidth: borders.standard,
    borderColor: colors.base,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 15,
    color: colors.ink,
  },
  notYet: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
    textAlign: 'center',
    paddingVertical: 12,
  },
});
