import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

const DEFAULT_REGION = {
  latitude: 19.4326,
  longitude: -99.1332,
  latitudeDelta: 0.02,
  longitudeDelta: 0.02,
};

export default function RideMap({ showDriver = false, destination = null }) {
  const mapRef = useRef(null);
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadLocation() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (mounted) {
            setRegion(DEFAULT_REGION);
            setLoading(false);
          }
          return;
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        if (mounted) {
          setRegion({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          });
        }
      } catch {
        if (mounted) setRegion(DEFAULT_REGION);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadLocation();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!region || !destination || !mapRef.current) return;

    mapRef.current.fitToCoordinates(
      [
        { latitude: region.latitude, longitude: region.longitude },
        { latitude: destination.latitude, longitude: destination.longitude },
      ],
      {
        edgePadding: { top: 120, right: 60, bottom: 280, left: 60 },
        animated: true,
      }
    );
  }, [destination, region]);

  if (loading || !region) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <MapView
      ref={mapRef}
      style={styles.map}
      provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
      initialRegion={region}
      showsUserLocation
      showsMyLocationButton={false}
      toolbarEnabled={false}>
      {destination && (
        <Marker coordinate={destination} title="Destino" pinColor="#06C167" />
      )}
      {showDriver && destination && (
        <Marker
          coordinate={{
            latitude: (region.latitude + destination.latitude) / 2,
            longitude: (region.longitude + destination.longitude) / 2,
          }}
          title="Conductor"
          pinColor="#000"
        />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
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
});
