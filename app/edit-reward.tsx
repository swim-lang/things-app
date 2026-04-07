import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';
import { useSafeBack } from '../lib/useSafeBack';

const SWATCHES = [
  { id: 'surface', color: colors.surface },
  { id: 'clay', color: colors.clay },
  { id: 'sage', color: colors.sage },
  { id: 'butter', color: colors.butter },
  { id: 'ink', color: colors.ink },
];

export default function EditReward() {
  const router = useRouter();
  const safeBack = useSafeBack('/rewards');
  const [tier, setTier] = useState<'small' | 'medium' | 'big'>('small');
  const [swatch, setSwatch] = useState('clay');
  const cost = tier === 'small' ? 5 : tier === 'medium' ? 15 : 40;

  const previewBg =
    SWATCHES.find((s) => s.id === swatch)?.color ?? colors.clay;
  const darkPreview = swatch === 'ink';

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.sheet} showsVerticalScrollIndicator={false}>
        <View style={styles.dragWrap}>
          <View style={styles.drag} />
        </View>

          <View style={styles.sheetHead}>
            <Text style={styles.topLabel}>// edit reward</Text>
            <Pressable hitSlop={10} onPress={safeBack}>
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>name</Text>
            <View style={styles.input}>
              <Text style={styles.inputText}>Coffee from the good place</Text>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>
              the specific thing <Text style={{ color: colors.mutedBorder }}>· optional</Text>
            </Text>
            <View style={[styles.input, { paddingVertical: 12 }]}>
              <Text style={styles.inputNote}>the oat latte, not the drip</Text>
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>tier</Text>
            <View style={styles.tierRow}>
              {(['small', 'medium', 'big'] as const).map((t) => {
                const on = t === tier;
                const marks = t === 'small' ? '5 marks' : t === 'medium' ? '15 marks' : '40 marks';
                return (
                  <Pressable
                    key={t}
                    style={[styles.tierBtn, on && styles.tierBtnOn]}
                    onPress={() => setTier(t)}
                  >
                    <Text style={[styles.tierName, { color: on ? colors.base : colors.ink }]}>
                      {t[0].toUpperCase() + t.slice(1)}
                    </Text>
                    <Text style={[styles.tierMarks, { color: on ? colors.sage : colors.muted }]}>
                      {marks}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>card color</Text>
            <View style={styles.swatchRow}>
              {SWATCHES.map((s) => {
                const on = s.id === swatch;
                return (
                  <Pressable key={s.id} onPress={() => setSwatch(s.id)}>
                    <View style={[styles.swatch, { backgroundColor: s.color }]}>
                      {on && (
                        <View style={styles.swatchCheck}>
                          <Text style={styles.swatchCheckMark}>✓</Text>
                        </View>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>preview</Text>
            <View style={[styles.previewCard, { backgroundColor: previewBg }]}>
              <View style={styles.previewHead}>
                <Text style={[styles.previewLabel, darkPreview && { color: colors.sage }]}>
                  {tier} · {cost} marks
                </Text>
                <Text style={[styles.previewProg, darkPreview && { color: colors.base }]}>
                  4 / {cost}
                </Text>
              </View>
              <Text style={[styles.previewName, darkPreview && { color: colors.base }]}>
                Coffee from the good place
              </Text>
              <Text style={[styles.previewNote, darkPreview && { color: colors.muted }]}>
                the oat latte, not the drip
              </Text>
            </View>
          </View>

          <View style={styles.buttonBlock}>
            <Pressable style={styles.primaryBtn} onPress={safeBack}>
              <Text style={styles.primaryBtnLabel}>Save changes</Text>
            </Pressable>
            <View style={styles.secondaryRow}>
              <Pressable style={styles.secondaryBtn}>
                <Text style={styles.secondaryLabel}>Reset progress</Text>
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
  dragWrap: { alignItems: 'center', paddingTop: 12 },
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
  inputNote: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 13,
    color: colors.ink,
  },

  tierRow: { flexDirection: 'row', gap: 6 },
  tierBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 2,
  },
  tierBtnOn: { backgroundColor: colors.ink },
  tierName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 14,
    letterSpacing: -0.1,
  },
  tierMarks: {
    fontFamily: 'SohneMono-Buch',
    fontSize: 9,
  },

  swatchRow: { flexDirection: 'row', gap: 8 },
  swatch: {
    width: 36,
    height: 36,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    position: 'relative',
  },
  swatchCheck: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: colors.ink,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchCheckMark: {
    color: colors.base,
    fontSize: 8,
    fontWeight: '700',
  },

  previewCard: {
    padding: 16,
    paddingHorizontal: 18,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    gap: 8,
  },
  previewHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  previewLabel: {
    ...type.caption,
    color: colors.ink,
    textTransform: 'uppercase',
  },
  previewProg: {
    ...type.caption,
    color: colors.ink,
  },
  previewName: {
    fontFamily: 'Sohne-Buch',
    fontSize: 15,
    color: colors.ink,
    letterSpacing: -0.1,
  },
  previewNote: {
    fontFamily: 'Sohne-Buch',
    fontStyle: 'italic',
    fontSize: 11,
    color: colors.ink,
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
