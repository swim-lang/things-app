import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { themes, type ThemeId } from '../design/themes';
import { useStore } from '../lib/store';
import { haptics } from '../lib/haptics';
import { useSafeBack } from '../lib/useSafeBack';

function Toggle({ on }: { on: boolean }) {
  return (
    <View style={[styles.toggleTrack, on && { backgroundColor: colors.ink }]}>
      <View
        style={[
          styles.toggleThumb,
          on ? styles.toggleThumbOn : styles.toggleThumbOff,
        ]}
      />
    </View>
  );
}

export default function Settings() {
  const router = useRouter();
  const safeBack = useSafeBack();
  const { settings, setSettings, marks } = useStore();
  const voiceOn = settings.voiceEnabled;
  const nudgeOn = settings.dailyNudge;
  const tone = settings.tone;

  const toneExample =
    tone === 'direct'
      ? '"Sort the mail pile. That\'s it." — direct'
      : tone === 'warmer'
      ? '"When you\'re ready, the mail is still waiting." — warmer'
      : '"mail · 5 min" — quieter';

  const toggleVoice = () => {
    haptics.tick();
    setSettings({ voiceEnabled: !voiceOn });
  };
  const toggleNudge = () => {
    haptics.tick();
    setSettings({ dailyNudge: !nudgeOn });
  };
  const selectTone = (t: 'direct' | 'warmer' | 'quieter') => {
    haptics.tick();
    setSettings({ tone: t });
  };

  const toggleWindow = (k: keyof typeof settings.windows) => {
    haptics.tick();
    setSettings({ windows: { ...settings.windows, [k]: !settings.windows[k] } });
  };

  const selectTheme = (t: ThemeId) => {
    haptics.tick();
    setSettings({ theme: t });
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
          <Text style={styles.topLabel}>// settings</Text>
          <View style={{ width: 56 }} />
        </View>

        <View style={styles.heroBlock}>
          <Text style={styles.heroLabel}>// you</Text>
          <Text style={styles.hero}>Your setup.</Text>
        </View>

        {/* Profile */}
        <View style={styles.wrap}>
          <View style={styles.profileCard}>
            <View style={styles.avatar} />
            <View style={styles.profileText}>
              <Text style={styles.profileName}>Sean</Text>
              <Text style={styles.profileMeta}>since apr 6 · {marks} starts</Text>
            </View>
            <Text style={styles.editLink}>edit →</Text>
          </View>
        </View>

        {/* Rhythm */}
        <SectionHead title="Your rhythm" meta="02 sections" />
        <View style={styles.wrap}>
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardTitle}>Preferred windows</Text>
              <Text style={styles.editHint}>tap to toggle</Text>
            </View>
            <View style={styles.chipRow}>
              {(['morning', 'afternoon', 'evening'] as const).map((w) => {
                const on = settings.windows[w];
                return (
                  <Pressable
                    key={w}
                    onPress={() => toggleWindow(w)}
                    style={[styles.chip, on && styles.chipOn]}
                  >
                    <Text style={on ? styles.chipOnLabel : styles.chipLabel}>{w}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardTitle}>Your contexts</Text>
              <Text style={styles.editHint}>current</Text>
            </View>
            <View style={styles.chipRow}>
              <View style={styles.chip}><Text style={styles.chipLabel}>home</Text></View>
              <View style={styles.chip}><Text style={styles.chipLabel}>desk</Text></View>
              <View style={styles.chip}><Text style={styles.chipLabel}>phone</Text></View>
              <View style={styles.chip}><Text style={styles.chipLabel}>out</Text></View>
              <View style={[styles.chip, styles.chipDashed]}><Text style={styles.chipLabelMuted}>+ add</Text></View>
            </View>
          </View>
        </View>

        {/* Look */}
        <SectionHead title="Look" meta="palette" />
        <View style={styles.wrap}>
          {(Object.values(themes)).map((t) => {
            const on = t.id === settings.theme;
            return (
              <Pressable
                key={t.id}
                style={[styles.themeCard, on && styles.themeCardOn]}
                onPress={() => selectTheme(t.id)}
              >
                <View style={styles.themeCardHead}>
                  <View style={styles.swatchRow}>
                    <View style={[styles.swatch, { backgroundColor: t.primary }]} />
                    <View style={[styles.swatch, { backgroundColor: t.secondary }]} />
                    <View style={[styles.swatch, { backgroundColor: t.tertiary }]} />
                  </View>
                  {on && (
                    <View style={styles.themeActiveDot}>
                      <Text style={styles.themeActiveMark}>✓</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.themeName}>{t.name}</Text>
                <Text style={styles.themeDesc}>{t.description}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Voice & nudges */}
        <SectionHead title="Voice & nudges" meta="03 settings" />
        <View style={styles.wrap}>
          <Pressable style={styles.toggleRow} onPress={toggleVoice}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Voice capture</Text>
              <Text style={styles.toggleSub}>mic access granted</Text>
            </View>
            <Toggle on={voiceOn} />
          </Pressable>
          <Pressable style={styles.toggleRow} onPress={toggleNudge}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Daily nudge</Text>
              <Text style={styles.toggleSub}>one soft ping at 9:00 am</Text>
            </View>
            <Toggle on={nudgeOn} />
          </Pressable>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Quiet hours</Text>
              <Text style={styles.toggleSub}>10 pm – 7 am · no nudges</Text>
            </View>
            <Text style={styles.editLink}>edit →</Text>
          </View>
        </View>

        {/* Tone */}
        <SectionHead title="Tone" meta="how i talk to you" />
        <View style={styles.wrap}>
          <View style={styles.toneCard}>
            <Text style={styles.toggleTitle}>Copy style</Text>
            <View style={styles.toneRow}>
              {(['direct', 'warmer', 'quieter'] as const).map((t) => {
                const on = t === tone;
                return (
                  <Pressable
                    key={t}
                    onPress={() => selectTone(t)}
                    style={[styles.toneBtn, on && styles.toneBtnOn]}
                  >
                    <Text style={[styles.toneLabel, { color: on ? colors.base : colors.ink }]}>
                      {t}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.toneExample}>{toneExample}</Text>
          </View>
        </View>

        {/* Data */}
        <SectionHead title="Your data" meta="yours to keep or go" />
        <View style={styles.wrap}>
          <View style={styles.linkRow}>
            <Text style={styles.linkLabel}>Export everything (.json)</Text>
            <Text style={styles.linkArrow}>→</Text>
          </View>
          <View style={styles.linkRow}>
            <Text style={styles.linkLabel}>Privacy & storage</Text>
            <Text style={styles.linkArrow}>→</Text>
          </View>
          <View style={[styles.linkRow, { borderColor: colors.muted }]}>
            <Text style={[styles.linkLabel, { color: colors.muted }]}>Delete my account</Text>
            <Text style={[styles.linkArrow, { color: colors.muted }]}>→</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footVersion}>things · v0.1.4 · build 47</Text>
          <Text style={styles.footMotto}>made slowly, on purpose</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHead({ title, meta }: { title: string; meta: string }) {
  return (
    <View style={styles.sectionHead}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionMeta}>{meta}</Text>
    </View>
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
    paddingBottom: spacing.xl,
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

  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: 6,
  },
  heroLabel: { ...type.label, color: colors.muted },
  hero: { ...type.hero, color: colors.ink },

  wrap: { paddingHorizontal: spacing.xl, gap: 10, paddingBottom: spacing.xl },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: colors.sage,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  profileText: { flex: 1, gap: 2 },
  profileName: {
    fontFamily: 'Signifier-Regular',
    fontSize: 18,
    color: colors.ink,
  },
  profileMeta: { ...type.caption, color: colors.muted },
  editLink: { ...type.caption, color: colors.muted },
  editHint: { ...type.caption, color: colors.muted },

  sectionHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: 10,
  },
  sectionTitle: { ...type.sectionHead, color: colors.ink },
  sectionMeta: { ...type.caption, color: colors.muted },

  card: {
    padding: 14,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 13,
    color: colors.ink,
  },

  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipDashed: { borderStyle: 'dashed', borderColor: colors.muted },
  chipLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 10,
    color: colors.ink,
    textTransform: 'uppercase',
  },
  chipLabelMuted: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  chipOnLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 10,
    color: colors.base,
    textTransform: 'uppercase',
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 14,
  },
  toggleTitle: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 13,
    color: colors.ink,
  },
  toggleSub: { ...type.caption, color: colors.muted, marginTop: 2 },
  toggleTrack: {
    width: 32,
    height: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    borderRadius: 999,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 12,
    height: 12,
    borderRadius: 999,
  },
  toggleThumbOn: {
    backgroundColor: colors.base,
    marginLeft: 'auto',
    marginRight: 1,
  },
  toggleThumbOff: {
    backgroundColor: colors.ink,
    marginLeft: 1,
  },

  themeCard: {
    padding: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 8,
  },
  themeCardOn: {
    borderWidth: 2.5,
  },
  themeCardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  swatchRow: { flexDirection: 'row', gap: 6 },
  swatch: {
    width: 26,
    height: 26,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  themeActiveDot: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeActiveMark: {
    color: colors.base,
    fontSize: 10,
    fontWeight: '700',
  },
  themeName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 15,
    color: colors.ink,
    marginTop: 2,
  },
  themeDesc: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 11,
    color: colors.muted,
  },
  toneCard: {
    padding: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 10,
  },
  toneRow: { flexDirection: 'row', gap: 6 },
  toneBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  toneBtnOn: { backgroundColor: colors.ink },
  toneLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 10,
  },
  toneExample: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 11,
    color: colors.muted,
  },

  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  linkLabel: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.ink,
  },
  linkArrow: { ...type.caption, color: colors.muted },

  footer: {
    paddingTop: spacing.xl,
    alignItems: 'center',
    gap: 6,
  },
  footVersion: { ...type.caption, color: colors.muted },
  footMotto: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 9,
    fontStyle: 'italic',
    color: colors.mutedBorder,
  },
});
