import { Tabs, router } from 'expo-router';

import { BottomNavigation } from '@/components/BottomNavigation';
import { useI18n } from '@/i18n/I18nContext';

export default function TabsLayout() {
  const { t } = useI18n();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => {
        const activeRoute = state.routes[state.index]?.name ?? 'index';
        return (
          <BottomNavigation
            activeRoute={activeRoute}
            onSelect={(routeName) =>
              router.navigate((routeName === 'index' ? '/' : `/${routeName}`) as never)
            }
          />
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: t.tabs.home }} />
      <Tabs.Screen name="services" options={{ title: t.tabs.services }} />
      <Tabs.Screen name="assistant" options={{ title: t.tabs.assistant }} />
      <Tabs.Screen name="issues" options={{ title: t.tabs.issues }} />
      <Tabs.Screen name="activity" options={{ title: t.tabs.activity }} />
      <Tabs.Screen name="profile" options={{ title: t.tabs.profile }} />
    </Tabs>
  );
}
