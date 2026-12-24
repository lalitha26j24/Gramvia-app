import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { useI18n } from '@/i18n/I18nContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export interface BottomNavItem {
  name: string;
  labelKey: 'home' | 'services' | 'assistant' | 'issues' | 'activity' | 'profile';
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}

export const MAIN_NAV_ITEMS: readonly BottomNavItem[] = [
  { name: 'index', labelKey: 'home', icon: 'home-outline', activeIcon: 'home' },
  { name: 'services', labelKey: 'services', icon: 'grid-outline', activeIcon: 'grid' },
  {
    name: 'assistant',
    labelKey: 'assistant',
    icon: 'chatbubble-ellipses-outline',
    activeIcon: 'chatbubble-ellipses',
  },
  { name: 'issues', labelKey: 'issues', icon: 'megaphone-outline', activeIcon: 'megaphone' },
  { name: 'activity', labelKey: 'activity', icon: 'bookmark-outline', activeIcon: 'bookmark' },
  { name: 'profile', labelKey: 'profile', icon: 'person-outline', activeIcon: 'person' },
] as const;

export interface BottomNavigationProps {
  activeRoute: string;
  onSelect: (routeName: string) => void;
}

export function BottomNavigation({ activeRoute, onSelect }: BottomNavigationProps) {
  const { colors, isHighContrast } = useAppTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.tabBarBg,
          borderTopColor: isHighContrast ? colors.borderStrong : colors.tabBarBorder,
          borderTopWidth: isHighContrast ? 2 : 1,
          paddingBottom: Math.max(insets.bottom, SPACING.xs),
        },
      ]}
      accessibilityRole="tablist"
    >
      {MAIN_NAV_ITEMS.map((item) => {
        const isActive = activeRoute === item.name;
        const tint = isActive ? colors.primary : colors.textMuted;
        const label = t.tabs[item.labelKey];

        return (
          <Pressable
            key={item.name}
            onPress={() => onSelect(item.name)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={label}
            style={styles.tab}
          >
            <View
              style={[
                styles.iconPill,
                isActive && { backgroundColor: colors.primarySoft },
              ]}
            >
              <Ionicons name={isActive ? item.activeIcon : item.icon} size={20} color={tint} />
            </View>
            <AppText
              variant="micro"
              style={{ color: tint, fontSize: 10.5, lineHeight: 13 }}
              weight={isActive ? '700' : '500'}
              numberOfLines={1}
            >
              {label}
            </AppText>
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
    justifyContent: 'space-around',
    paddingTop: SPACING.xs + 2,
    paddingHorizontal: SPACING.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minHeight: 50,
  },
  iconPill: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
    borderRadius: 14,
  },
});

