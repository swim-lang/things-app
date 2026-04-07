import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { useSafeBack } from '../lib/useSafeBack';

function Segment({
  label,
  active,
  onPress,
  flex = 1,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  flex?: number;
}) {
  const sizing =
    flex > 0
      ? { flex }
      : { alignSelf: 'flex-start' as const, minWidth: 60 };
  return (
    <Pressable
      style={[styles.seg, sizing, active && styles.segOn]}
      onPress={onPress}
    >
      <Text style={[styles.segLabel, active && { color: colors.base }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function EditTask() {
  const router = useRouter();
  const safeBack = useSafeBack('/tasks');
  const [context, setContext] = useState('home');
  const [time, setTime] = useState('15');
  const [energy, setEnergy] = useState('low');
  const [window, setWindow] = useState('anytime');
  const [dread, setDread] = useState(false);

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.sheet} showsVerticalScrollIndicator={false}>
        <View style={styles.dragWrap}>
          <View style={styles.drag} />
        </View>

          <View style={styles.sheetHead}>
            <Text style={styles.topLabel}>// edit</Text>
            <Pressable hitSlop={10} onPress={safeBack}>
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>name</Text>
            <View style={styles.input}>
              <Text style={styles.inputText}>Sort the mail pile on the counter</Text>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>context</Text>
            <View style={styles.row}>
              {['home', 'desk', 'phone', 'out'].map((c) => (
                <Segment key={c} label={c} active={c === context} onPress={() => setContext(c)} flex={0} />
              ))}
            </View>
          </View>

          <View style={styles.twoCol}>
            <View style={styles.twoColItem}>
              <Text style={styles.fieldLabel}>time</Text>
              <View style={styles.row}>
                {['5', '15', '30+'].map((t) => (
                  <Segment key={t} label={t} active={t === time} onPress={() => setTime(t)} />
                ))}
              </View>
            </View>
            <View style={styles.twoColItem}>
              <Text style={styles.fieldLabel}>energy</Text>
              <View style={styles.row}>
                {['low', 'med', 'high'].map((e) => (
                  <Segment key={e} label={e} active={e === energy} onPress={() => setEnergy(e)} />
                ))}
              </View>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>window</Text>
            <View style={styles.row}>
              {['morning', 'aftern.', 'evening', 'anytime'].map((w) => (
                <Segment key={w} label={w} active={w === window} onPress={() => setWindow(w)} />
              ))}
            </View>
          </View>

          <Pressable
            style={styles.dreadCard}
            onPress={() => setDread((v) => !v)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.dreadTitle}>Dread flag</Text>
              <Text style={styles.dreadSub}>
                marks it as something you've been avoiding
              </Text>
            </View>
            <View style={[styles.dreadToggle, dread && { backgroundColor: colors.ink }]}>
              <View style={[styles.dreadThumb, dread ? styles.dreadThumbOn : styles.dreadThumbOff]} />
            </View>
          </Pressable>

        <View style={styles.buttonBlock}>
          <Pressable style={styles.primaryBtn} onPress={safeBack}>
            <Text style={styles.primaryBtnLabel}>Save changes</Text>
          </Pressable>
          <View style={styles.secondaryRow}>
            <Pressable style={styles.secondaryBtn}>
              <Text style={styles.secondaryLabel}>Move to someday</Text>
            </Pressable>
            <Pressable style={styles.secondaryBtn}>
              <Text style={styles.secondaryLabel}>Delete</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.base },
  sheet: {
    paddingBottom: spacing.xxxl,
  },
  dragWrap: {
    alignItems: 'center',
    paddingTop: 12,
  },
  drag: {
    width: 48,
    height: 4,
    borderRadius: 999,
    backgroundColor: colors.mutedBorder,
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  topLabel: { ...type.label, color: colors.muted },
  cancel: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
  },

  field: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    gap: 6,
  },
  fieldLabel: {
    ...type.caption,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  input: {
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  inputText: {
    fontFamily: 'Signifier-Regular',
    fontSize: 18,
    lineHeight: 22,
    color: colors.ink,
  },

  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  seg: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segOn: { backgroundColor: colors.ink },
  segLabel: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 10,
    color: colors.ink,
    textTransform: 'uppercase',
  },

  twoCol: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  twoColItem: { flex: 1, gap: 6 },

  dreadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.butter,
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
  dreadTitle: {
    fontFamily: 'Sohne-Kraftig',
    fontSize: 12,
    color: colors.ink,
  },
  dreadSub: { ...type.caption, color: colors.muted, marginTop: 2 },
  dreadToggle: {
    width: 32,
    height: 18,
    borderRadius: 999,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    justifyContent: 'center',
  },
  dreadThumb: { width: 12, height: 12, borderRadius: 999 },
  dreadThumbOn: {
    backgroundColor: colors.base,
    marginLeft: 'auto',
    marginRight: 1,
  },
  dreadThumbOff: {
    backgroundColor: colors.ink,
    marginLeft: 1,
  },

  buttonBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    gap: 10,
  },
  primaryBtn: {
    paddingVertical: 18,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    fontFamily: 'Sohne-Halbfett',
    fontSize: 15,
    color: colors.base,
  },
  secondaryRow: { flexDirection: 'row', gap: 10 },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 13,
    borderWidth: borders.standard,
    borderColor: colors.muted,
    alignItems: 'center',
  },
  secondaryLabel: {
    fontFamily: 'Sohne-Buch',
    fontSize: 13,
    color: colors.muted,
  },
});
