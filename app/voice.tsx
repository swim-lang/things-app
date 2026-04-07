import { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { haptics } from '../lib/haptics';
import { useStore } from '../lib/store';
import type { Task } from '../data/types';

const DARK_BG = '#1F1D1A';
const DARK_CARD = '#2D2A25';
const DARK_BORDER = '#3A3732';

// Stubbed "captures" — loaded one at a time while recording to fake
// the feeling of ElevenLabs transcribing on the fly.
const STUB_CAPTURES: Task[] = [
  {
    id: `v-${Date.now()}-1`,
    name: 'Sort the mail pile on the counter',
    context: 'home',
    time: '15',
    energy: 'low',
    window: 'morning',
  },
  {
    id: `v-${Date.now()}-2`,
    name: 'Text Mara back about Saturday',
    context: 'phone',
    time: '5',
    energy: 'low',
    window: 'anytime',
  },
  {
    id: `v-${Date.now()}-3`,
    name: 'Water the plants before they droop',
    context: 'home',
    time: '5',
    energy: 'low',
    window: 'anytime',
  },
];

export default function Voice() {
  const router = useRouter();
  const { addTask } = useStore();
  const [recording, setRecording] = useState(false);
  const [caught, setCaught] = useState<Task[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const captureIdxRef = useRef(0);

  const startRecording = () => {
    haptics.earnedMark();
    setRecording(true);
    captureIdxRef.current = 0;
    timerRef.current = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        // Drop a new captured item every 2 seconds, up to STUB_CAPTURES.length
        if (next % 2 === 0 && captureIdxRef.current < STUB_CAPTURES.length) {
          const newTask = STUB_CAPTURES[captureIdxRef.current];
          setCaught((prev) => [...prev, newTask]);
          haptics.tick();
          captureIdxRef.current += 1;
        }
        return next;
      });
    }, 1000);
  };

  const stopRecording = () => {
    haptics.tick();
    setRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const toggleRecording = () => {
    if (recording) stopRecording();
    else startRecording();
  };

  const keep = () => {
    caught.forEach((t) => addTask(t));
    haptics.rewardUnlocked();
    router.replace('/tasks');
  };

  const cancel = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    router.replace('/');
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const mmss = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.liveDot,
                !recording && { backgroundColor: DARK_BORDER },
              ]}
            />
            <Text style={styles.statusLabel}>
              {recording ? '// listening' : '// ready'}
            </Text>
          </View>
          <Pressable style={styles.doneBtn} onPress={cancel} hitSlop={10}>
            <Text style={styles.doneLabel}>close</Text>
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.heroBlock}>
          <Text style={styles.hero}>Tell me what's{'\n'}on your mind.</Text>
          <Text style={styles.heroSub}>
            Don't think. Just talk. I'll sort it out.
          </Text>
        </View>

        {/* Mic button */}
        <View style={styles.micBlock}>
          <Pressable onPress={toggleRecording} style={styles.micWrap}>
            <View style={[styles.micRingOuter, recording && styles.micRingActive]} />
            <View style={[styles.micRingInner, recording && styles.micRingActive]} />
            <View
              style={[
                styles.micDisc,
                recording && styles.micDiscActive,
              ]}
            >
              {recording && <View style={styles.micStop} />}
            </View>
          </Pressable>
          <Text style={styles.micInstruction}>
            {recording ? 'tap to stop' : 'tap to start'}
          </Text>
          <View style={styles.micMetaRow}>
            <Text style={styles.micMeta}>{mmss}</Text>
            {caught.length > 0 && (
              <>
                <View style={styles.micMetaDot} />
                <Text style={styles.micMeta}>{caught.length} caught</Text>
              </>
            )}
          </View>
        </View>

        {/* Caught list */}
        {caught.length > 0 && (
          <View style={styles.caughtBlock}>
            <Text style={styles.caughtLabel}>
              // caught · {caught.length}
            </Text>
            {caught.map((c, i) => (
              <View key={c.id} style={styles.caughtCard}>
                <View style={styles.caughtHead}>
                  <Text style={styles.caughtNo}>
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                  <Text style={styles.caughtMeta}>
                    {c.context} · {c.time}m · {c.energy}
                  </Text>
                </View>
                <Text style={styles.caughtName}>{c.name}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable onPress={cancel} hitSlop={10}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
        <Pressable onPress={keep} hitSlop={10} disabled={caught.length === 0}>
          <Text
            style={[
              styles.keep,
              caught.length === 0 && { color: DARK_BORDER },
            ]}
          >
            {caught.length > 0
              ? `Keep ${caught.length} item${caught.length === 1 ? '' : 's'} →`
              : 'Nothing yet'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: DARK_BG },
  scroll: { paddingBottom: spacing.xl },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.clay,
  },
  statusLabel: {
    ...type.label,
    color: colors.sage,
  },
  doneBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: borders.standard,
    borderColor: colors.base,
  },
  doneLabel: {
    ...type.label,
    color: colors.base,
    fontSize: 10,
  },

  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  hero: {
    fontFamily: 'Signifier-Regular',
    fontSize: 34,
    lineHeight: 34,
    letterSpacing: -0.7,
    color: colors.base,
  },
  heroSub: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },

  micBlock: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: 18,
  },
  micWrap: {
    width: 128,
    height: 128,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micRingOuter: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 999,
    borderWidth: borders.standard,
    borderColor: DARK_BORDER,
  },
  micRingInner: {
    position: 'absolute',
    width: 104,
    height: 104,
    borderRadius: 999,
    borderWidth: borders.standard,
    borderColor: DARK_BORDER,
  },
  micRingActive: {
    borderColor: colors.clay,
  },
  micDisc: {
    width: 80,
    height: 80,
    borderRadius: 999,
    backgroundColor: colors.clay,
    borderWidth: borders.standard,
    borderColor: colors.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micDiscActive: {
    backgroundColor: colors.base,
    borderColor: colors.clay,
  },
  micStop: {
    width: 24,
    height: 24,
    backgroundColor: colors.clay,
  },
  micInstruction: {
    ...type.label,
    color: colors.muted,
    fontSize: 10,
  },
  micMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  micMeta: {
    ...type.caption,
    color: colors.muted,
  },
  micMetaDot: {
    width: 4,
    height: 4,
    borderRadius: 999,
    backgroundColor: DARK_BORDER,
  },

  caughtBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    gap: 10,
  },
  caughtLabel: {
    ...type.caption,
    color: colors.muted,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  caughtCard: {
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: DARK_CARD,
    borderWidth: borders.standard,
    borderColor: DARK_BORDER,
    gap: 8,
  },
  caughtHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  caughtNo: { ...type.caption, color: colors.sage },
  caughtMeta: { ...type.caption, color: colors.muted },
  caughtName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 15,
    lineHeight: 20,
    color: colors.base,
    letterSpacing: -0.1,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    borderTopWidth: borders.standard,
    borderTopColor: DARK_BORDER,
  },
  cancel: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
    paddingVertical: spacing.sm,
  },
  keep: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 13,
    color: colors.base,
    paddingVertical: spacing.sm,
  },
});
