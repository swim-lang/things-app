import { View, StyleSheet } from 'react-native';
import { colors, borders } from '../design/theme';

interface Props {
  step: 1 | 2 | 3 | 4;
}

export function OnboardingProgress({ step }: Props) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4].map((i) => (
        <View
          key={i}
          style={[
            styles.seg,
            i <= step ? styles.segFilled : styles.segEmpty,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  seg: {
    width: 22,
    height: 6,
  },
  segFilled: {
    backgroundColor: colors.ink,
  },
  segEmpty: {
    backgroundColor: 'transparent',
    borderWidth: borders.standard,
    borderColor: colors.ink,
  },
});
