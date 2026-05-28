import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';

import RideBottomPanel from '@/components/RideBottomPanel';
import RideMap from '@/components/RideMap';
import RideTypeCard from '@/components/RideTypeCard';
import Colors from '@/constants/Colors';
import { RIDE_TYPES } from '@/data/mockData';
import { createRide } from '@/services/rides';
import { getCurrentCoordinates } from '@/utils/geocoding';

export default function HomeScreen() {
  const { destination, destLat, destLng } = useLocalSearchParams();

  const [selectedRide, setSelectedRide] = useState(RIDE_TYPES[0].id);
  const [submitting, setSubmitting] = useState(false);

  const hasDestination = Boolean(destination);
  const destinationCoords = useMemo(() => {
    if (destLat && destLng) {
      return { latitude: parseFloat(destLat), longitude: parseFloat(destLng) };
    }
    return null;
  }, [destLat, destLng]);

  async function handleConfirmRide() {
    if (!destination) return;

    setSubmitting(true);

    const pickup = await getCurrentCoordinates();

    const { data, error } = await createRide({
      dropoffAddress: destination,
      dropoffLat: destinationCoords?.latitude,
      dropoffLng: destinationCoords?.longitude,
      pickupLat: pickup?.latitude,
      pickupLng: pickup?.longitude,
      rideType: selectedRide,
    });
    setSubmitting(false);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    Alert.alert('Viaje solicitado', 'Buscando conductor cercano...', [
      {
        text: 'Ver actividad',
        onPress: () => router.push('/rides'),
      },
      { text: 'OK', onPress: () => router.replace('/') },
    ]);

    if (data) {
      console.log('Viaje creado:', data.id);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.mapWrapper}>
        <RideMap showDriver={hasDestination} destination={destinationCoords} />
      </View>

      <View style={styles.header}>
        <Pressable style={styles.menuBtn} onPress={() => router.push('/(tabs)/profile')}>
          <Ionicons name="menu" size={24} color={Colors.uberBlack} />
        </Pressable>
      </View>

      <View style={styles.content}>
        {hasDestination ? (
          <View style={styles.bookingPanel}>
            <View style={styles.handle} />
            <Text style={styles.panelTitle}>Elige tu viaje</Text>
            <Text style={styles.routeLabel} numberOfLines={2}>
              Hacia: {destination}
            </Text>

            <Pressable
              style={styles.changeDest}
              onPress={() => router.push('/pick-destination')}>
              <Ionicons name="create-outline" size={16} color={Colors.uberGray} />
              <Text style={styles.changeDestText}>Cambiar destino</Text>
            </Pressable>

            {RIDE_TYPES.map((ride) => (
              <RideTypeCard
                key={ride.id}
                ride={ride}
                selected={selectedRide === ride.id}
                onPress={() => setSelectedRide(ride.id)}
              />
            ))}

            <Pressable
              style={({ pressed }) => [
                styles.confirmBtn,
                pressed && styles.pressed,
                submitting && styles.disabled,
              ]}
              onPress={handleConfirmRide}
              disabled={submitting}>
              {submitting ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.confirmText}>Confirmar {selectedRide.toUpperCase()}</Text>
              )}
            </Pressable>
          </View>
        ) : (
          <RideBottomPanel />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'column',
  },
  mapWrapper: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 1,
  },
  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  bookingPanel: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 12,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12,
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.uberBlack,
    marginBottom: 4,
  },
  routeLabel: {
    fontSize: 14,
    color: Colors.uberGray,
    marginBottom: 8,
  },
  changeDest: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  changeDestText: {
    fontSize: 13,
    color: Colors.uberGray,
    fontWeight: '500',
  },
  confirmBtn: {
    backgroundColor: Colors.uberBlack,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    minHeight: 52,
    justifyContent: 'center',
  },
  confirmText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.7,
  },
  pressed: {
    opacity: 0.85,
  },
});
