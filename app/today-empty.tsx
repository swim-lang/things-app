import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { TabBar } from '../components/TabBar';

const STEPS = [
  { n: '01', label: 'Say a few things out loud.', time: '~30s', active: true },
  { n: '02', label: "I'll sort them.", time: 'auto', active: false },
  { n: '03', label: 'We find the smallest one.', time: 'next', active: false },
];

export default function TodayEmpty() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.body}>
        <View style={styles.topMetaRow}>
          <Text style={styles.dateMeta}>mon · 04.06</Text>
          <View style={styles.avatar} />
        </View>
        <View style={styles.heroBlock}>
          <Text style={styles.heroLabel}>// welcome, sean</Text>
          <Text style={styles.hero}>No things yet.</Text>
          <Text style={styles.heroItalic}>Also fine.</Text>
        </View>

        <View style={styles.explainBlock}>
          <Text style={styles.explain}>
            Once you tell me a few things on your mind, I'll suggest one or two that might actually feel doable — based on how you're feeling right now.
          </Text>
        </View>

        <View style={styles.stepsBlock}>
          {STEPS.map((s) => (
            <View
              key={s.n}
              style={[styles.stepRow, !s.active && styles.stepRowMuted]}
            >
              <View style={[styles.stepNum, s.active && styles.stepNumActive]}>
                <Text
                  style={[
                    styles.stepNumLabel,
                    { color: s.active ? colors.base : colors.ink },
                  ]}
                >
                  {s.n}
                </Text>
              </View>
              <Text style={styles.stepLabel}>{s.label}</Text>
              <Text style={styles.stepTime}>{s.time}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={() => router.push('/voice')}>
            <View style={styles.clayDot} />
            <Text style={styles.primaryBtnLabel}>Hold to speak</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn}>
            <Text style={styles.ghostBtnLabel}>Type instead</Text>
          </Pressable>
          <Text style={styles.footNote}>there is no wrong way to start</Text>
        </View>
      </View>

      <TabBar active="Today" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },

  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  dateMeta: { ...type.meta, color: colors.muted },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: colors.sage,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },

  body: { flex: 1, paddingHorizontal: spacing.xl },

  heroBlock: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    gap: 6,
  },
  heroLabel: { ...type.label, color: colors.muted, marginBottom: 4 },
  hero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 38,
    lineHeight: 38,
    letterSpacing: -0.8,
    color: colors.ink,
  },
  heroItalic: {
    fontFamily: 'Signifier-Regular',
    fontStyle: 'italic',
    fontSize: 38,
    lineHeight: 38,
    letterSpacing: -0.8,
    color: colors.clay,
  },

  explainBlock: { paddingBottom: spacing.xl },
  explain: {
    fontFamily: 'Sohne-Buch',
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },

  stepsBlock: { gap: 14, paddingBottom: spacing.xl },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  stepRowMuted: { opacity: 0.55 },
  stepNum: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  stepNumActive: { backgroundColor: colors.ink },
  stepNumLabel: {
    fontFamily: 'SohneMono-Kraftig',
    fontSize: 10,
  },
  stepLabel: {
    flex: 1,
    fontFamily: 'Sohne-Buch',
    fontSize: 14,
    color: colors.ink,
  },
  stepTime: { ...type.caption, color: colors.muted },

  buttonBlock: {
    marginTop: 'auto',
    paddingTop: spacing.md,
    gap: 10,
    paddingBottom: spacing.sm,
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
  footNote: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
    textTransform: 'uppercase',
    paddingTop: 4,
  },
});
