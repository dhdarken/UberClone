import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

import Colors from '@/constants/Colors';
import { getCurrentCoordinates, reverseGeocode } from '@/utils/geocoding';

const DEFAULT_REGION = {
  latitude: 19.4326,
  longitude: -99.1332,
  latitudeDelta: 0.02,
  longitudeDelta: 0.02,
};

export default function PickDestinationScreen() {
  const mapRef = useRef(null);
  const [region, setRegion] = useState(DEFAULT_REGION);
  const [pin, setPin] = useState(null);
  const [address, setAddress] = useState('');
  const [loadingMap, setLoadingMap] = useState(true);
  const [loadingAddress, setLoadingAddress] = useState(false);

  useEffect(() => {
    getCurrentCoordinates().then((coords) => {
      if (coords) {
        const nextRegion = {
          ...coords,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        };
        setRegion(nextRegion);
        mapRef.current?.animateToRegion(nextRegion, 500);
      }
      setLoadingMap(false);
    });
  }, []);

  async function handleMapPress(coordinate) {
    setPin(coordinate);
    setLoadingAddress(true);
    const label = await reverseGeocode(coordinate);
    setAddress(label);
    setLoadingAddress(false);
  }

  function confirmDestination() {
    if (!pin || !address) return;

    router.replace({
      pathname: '/',
      params: {
        destination: address,
        destLat: String(pin.latitude),
        destLng: String(pin.longitude),
      },
    });
  }

  return (
    <View style={styles.container}>
      {loadingMap ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.uberBlack} />
        </View>
      ) : (
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={region}
          showsUserLocation
          onPress={(e) => handleMapPress(e.nativeEvent.coordinate)}>
          {pin && (
            <Marker coordinate={pin} title="Destino" pinColor="#06C167" />
          )}
        </MapView>
      )}

      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.uberBlack} />
        </Pressable>
        <Text style={styles.topTitle}>Elige tu destino</Text>
      </View>

      <View style={styles.hintBanner}>
        <Ionicons name="hand-left-outline" size={18} color={Colors.uberBlack} />
        <Text style={styles.hintText}>Toca el mapa donde quieres ir</Text>
      </View>

      <View style={styles.bottomPanel}>
        {loadingAddress ? (
          <ActivityIndicator color={Colors.uberBlack} style={styles.addressLoader} />
        ) : (
          <Text style={styles.addressText} numberOfLines={2}>
            {pin ? address : 'Selecciona un punto en el mapa'}
          </Text>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.confirmBtn,
            (!pin || loadingAddress) && styles.confirmDisabled,
            pressed && pin && styles.pressed,
          ]}
          onPress={confirmDestination}
          disabled={!pin || loadingAddress}>
          <Text style={styles.confirmText}>Confirmar destino</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
  },
  topBar: {
    position: 'absolute',
    top: 56,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  topTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.uberBlack,
    backgroundColor: '#FFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  hintBanner: {
    position: 'absolute',
    top: 120,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  hintText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.uberBlack,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
  },
  addressText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.uberBlack,
    marginBottom: 16,
    minHeight: 44,
  },
  addressLoader: {
    marginBottom: 16,
  },
  confirmBtn: {
    backgroundColor: Colors.uberBlack,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmDisabled: {
    opacity: 0.4,
  },
  confirmText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.85,
  },
});
