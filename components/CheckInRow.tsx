import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, borders, type } from '../design/theme';

interface Option {
  value: string;
  label: string;
}

interface Props {
  label: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
}

export function CheckInRow({ label, options, selected, onSelect }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.options}>
        {options.map((opt) => {
          const isActive = opt.value === selected;
          return (
            <Pressable
              key={opt.value}
              onPress={() => onSelect(opt.value)}
              style={[
                styles.chip,
                isActive
                  ? styles.chipActive
                  : { borderColor: colors.mutedBorder },
              ]}
            >
              <Text
                style={[
                  styles.chipLabel,
                  { color: isActive ? colors.base : colors.ink },
                  !isActive && { color: colors.muted },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderWidth: borders.standard,
    borderColor: colors.ink,
    marginBottom: 10,
  },
  label: {
    ...type.bodySmall,
    color: colors.muted,
  },
  options: {
    flexDirection: 'row',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  chipLabel: {
    ...type.bodySmall,
    fontSize: 12,
  },
});
