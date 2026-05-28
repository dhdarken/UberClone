import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { fetchSavedPlaces } from '@/services/places';

export default function RideBottomPanel({ destination }) {
  async function goToSavedPlace(icon) {
    const { data } = await fetchSavedPlaces();
    const place = data.find((p) => p.icon === icon);
    if (place) {
      router.replace({
        pathname: '/',
        params: { destination: place.subtitle ?? place.title },
      });
    }
  }

  return (
    <View style={styles.panel}>
      <View style={styles.handle} />
      <Text style={styles.greeting}>¿A dónde vamos?</Text>

      <Link href="/modal" asChild>
        <Pressable style={({ pressed }) => [styles.searchBox, pressed && styles.pressed]}>
          <Ionicons name="search" size={24} color={Colors.uberGray} />
          <Text style={destination ? styles.destinationText : styles.placeholder}>
            {destination ?? 'Buscar dirección'}
          </Text>
        </Pressable>
      </Link>

      <Link href="/pick-destination" asChild>
        <Pressable style={({ pressed }) => [styles.mapBtn, pressed && styles.pressed]}>
          <Ionicons name="map-outline" size={24} color={Colors.uberBlack} />
          <Text style={styles.mapBtnText}>Elegir en el mapa</Text>
        </Pressable>
      </Link>

      <View style={styles.quickActions}>
        <QuickAction icon="home-outline" label="Casa" onPress={() => goToSavedPlace('home')} />
        <QuickAction
          icon="briefcase-outline"
          label="Trabajo"
          onPress={() => goToSavedPlace('briefcase')}
        />
        <QuickAction icon="map-outline" label="Mapa" onPress={() => router.push('/pick-destination')} />
      </View>
    </View>
  );
}

function QuickAction({
  icon,
  label,
  onPress,
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.quickBtn, pressed && styles.pressed]}
      onPress={onPress}>
      <Ionicons name={icon} size={26} color={Colors.uberBlack} />
      <Text style={styles.quickLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 12,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.uberBlack,
    marginBottom: 24,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.uberLightGray,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.uberLightGray,
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 14,
    gap: 12,
  },
  mapBtnText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  placeholder: {
    fontSize: 17,
    color: Colors.uberGray,
  },
  destinationText: {
    fontSize: 17,
    color: Colors.uberBlack,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 16,
  },
  quickBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: Colors.uberLightGray,
    borderRadius: 14,
    gap: 10,
  },
  quickLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.uberBlack,
  },
  pressed: {
    opacity: 0.75,
  },
});
