import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';

export default function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Meu Dia',
          tabBarIcon: ({ color }) => <Ionicons name="sunny" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="linhas/index"
        options={{
          title: 'Linhas',
          tabBarIcon: ({ color }) => <Ionicons name="bus" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color }) => <Ionicons name="map" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{
          title: 'Favoritos',
          tabBarIcon: ({ color }) => <Ionicons name="heart" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="notificacoes"
        options={{
          title: 'Alertas',
          tabBarIcon: ({ color }) => <Ionicons name="notifications" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="assistencia/index"
        options={{
          title: 'Assistência',
          tabBarIcon: ({ color }) => <Ionicons name="help-circle-outline" size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
