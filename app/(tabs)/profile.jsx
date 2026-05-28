import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

import Colors from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { fetchRideCount } from '@/services/rides';
import { getInitials } from '@/utils/format';

const MENU_ITEMS = [
  { icon: 'wallet-outline', label: 'Métodos de pago', subtitle: 'Visa •••• 4242' },
  { icon: 'gift-outline', label: 'Promociones', subtitle: '2 cupones disponibles' },
  { icon: 'help-circle-outline', label: 'Ayuda', subtitle: 'Centro de soporte' },
  { icon: 'settings-outline', label: 'Configuración', subtitle: 'Cuenta y privacidad' },
];

export default function ProfileScreen() {
  const { user, profile, signOut } = useAuth();
  const [rideCount, setRideCount] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchRideCount(user.id).then(setRideCount);
    }
  }, [user?.id]);

  async function handleLogout() {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Salir',
        style: 'destructive',
        onPress: async () => {
          setLoggingOut(true);
          await signOut();
          setLoggingOut(false);
          router.replace('/login');
        },
      },
    ]);
  }

  const displayName = profile?.full_name ?? user?.email?.split('@')[0] ?? 'Usuario';
  const initials = getInitials(profile?.full_name ?? displayName);
  const rating = profile?.rating?.toFixed(2) ?? '5.00';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.uberBlack} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#000" />
            <Text style={styles.rating}>{rating}</Text>
            <Text style={styles.rides}> · {rideCount} viajes</Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}>
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={24} color={Colors.uberBlack} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.uberGray} />
            </Pressable>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [styles.logoutBtn, pressed && styles.pressed]}
          onPress={handleLogout}
          disabled={loggingOut}>
          {loggingOut ? (
            <ActivityIndicator color="#C13515" />
          ) : (
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          )}
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingBottom: 200,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.uberLightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 0,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.uberBlack,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '700',
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.uberBlack,
    marginBottom: 6,
  },
  email: {
    fontSize: 15,
    color: Colors.uberGray,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 4,
    color: Colors.uberBlack,
  },
  rides: {
    fontSize: 15,
    color: Colors.uberGray,
  },
  menuSection: {
    marginBottom: 40,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.uberLightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  menuSubtitle: {
    fontSize: 14,
    color: Colors.uberGray,
    marginTop: 4,
  },
  logoutBtn: {
    marginTop: 48,
    paddingVertical: 18,
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
    minHeight: 56,
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#C13515',
  },
  pressed: {
    opacity: 0.75,
  },
  spacer: {
    height: 150,
  },
});
