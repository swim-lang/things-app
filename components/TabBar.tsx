import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, borders, type } from '../design/theme';

const TABS = [
  { name: 'Today', route: '/' },
  { name: 'Tasks', route: '/tasks' },
  { name: 'Rewards', route: '/rewards' },
  { name: 'Progress', route: '/progress' },
] as const;

export type TabName = (typeof TABS)[number]['name'];

interface Props {
  active: TabName;
}

export function TabBar({ active }: Props) {
  const router = useRouter();

  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const isActive = tab.name === active;
        return (
          <Pressable
            key={tab.name}
            onPress={() => router.push(tab.route as any)}
            style={styles.tab}
            hitSlop={10}
          >
            {isActive && <View style={styles.dot} />}
            <Text
              style={[
                styles.label,
                { color: isActive ? colors.ink : colors.muted },
                isActive && styles.labelActive,
              ]}
            >
              {tab.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl - 6,
    borderTopWidth: borders.standard,
    borderTopColor: colors.ink,
    backgroundColor: colors.base,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.clay,
  },
  label: {
    ...type.bodySmall,
    letterSpacing: -0.1,
  },
  labelActive: {
    fontFamily: 'Sohne-Halbfett',
  },
});
