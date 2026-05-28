import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import Colors from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.uberBlack,
        tabBarInactiveTintColor: Colors.uberGray,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopColor: Colors.light.border,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: Platform.OS === 'ios' ? 12 : 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginBottom: Platform.OS === 'ios' ? 4 : 6,
        },
        tabBarIconStyle: {
          marginBottom: Platform.OS === 'ios' ? 4 : 2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarStyle: { display: 'none' },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="rides"
        options={{
          title: 'Actividad',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
