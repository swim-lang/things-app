import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../../design/theme';
import { OnboardingProgress } from '../../components/OnboardingProgress';

interface Window {
  id: string;
  label: string;
  hours: string;
  bg: string;
}

const WINDOWS: Window[] = [
  { id: 'morning', label: 'Morning', hours: '5 am – 12 pm', bg: colors.butter },
  { id: 'afternoon', label: 'Afternoon', hours: '12 pm – 5 pm', bg: colors.surface },
  { id: 'evening', label: 'Evening', hours: '5 pm – 10 pm', bg: colors.sage },
  { id: 'varies', label: 'It varies', hours: "that's also valid", bg: colors.surface },
];

export default function Onboarding04() {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set(['morning', 'evening']));

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable hitSlop={10} onPress={() => router.back()}>
            <Text style={styles.back}>← back</Text>
          </Pressable>
          <OnboardingProgress step={4} />
        </View>

        <View style={styles.heroBlock}>
          <Text style={styles.label}>// step 04 · rhythm</Text>
          <Text style={styles.hero}>When do you{'\n'}feel most like{'\n'}yourself?</Text>
          <Text style={styles.sub}>
            Tap any that fit. I'll use this to suggest the right kind of task at the right kind of hour.
          </Text>
        </View>

        <View style={styles.windowsWrap}>
          {WINDOWS.map((w) => {
            const isOn = selected.has(w.id);
            return (
              <Pressable
                key={w.id}
                style={[styles.windowRow, { backgroundColor: w.bg }]}
                onPress={() => toggle(w.id)}
              >
                <View style={styles.windowText}>
                  <Text style={styles.windowTitle}>{w.label}</Text>
                  <Text style={styles.windowHours}>{w.hours}</Text>
                </View>
                <View
                  style={[
                    styles.check,
                    isOn && { backgroundColor: colors.ink },
                  ]}
                >
                  {isOn && <Text style={styles.checkMark}>✓</Text>}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={() => router.push('/')}>
            <Text style={styles.primaryBtnLabel}>You're ready →</Text>
          </Pressable>
          <Text style={styles.footNote}>nothing is locked in · change any of this later</Text>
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

  windowsWrap: {
    paddingHorizontal: spacing.xl,
    gap: 10,
    paddingBottom: spacing.lg,
  },
  windowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  windowText: { gap: 2 },
  windowTitle: {
    fontFamily: 'Signifier-Regular',
    fontSize: 19,
    color: colors.ink,
  },
  windowHours: {
    ...type.caption,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  check: {
    width: 22,
    height: 22,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: colors.base,
    fontSize: 14,
    fontWeight: '700',
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    gap: 10,
    marginTop: 'auto',
  },
  primaryBtn: {
    paddingVertical: 18,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 17,
    color: colors.ink,
  },
  footNote: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
  },
});
