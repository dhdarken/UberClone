import { StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';

export default function RideMap({ showDriver, destination }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mapa</Text>
      <Text style={styles.hint}>El mapa interactivo funciona en iPhone/Android con Expo Go</Text>
      {destination && (
        <Text style={styles.dest}>
          Destino: {destination.latitude.toFixed(4)}, {destination.longitude.toFixed(4)}
        </Text>
      )}
      {showDriver && <Text style={styles.driver}>Conductor en camino...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.uberBlack,
  },
  hint: {
    fontSize: 14,
    color: Colors.uberGray,
    textAlign: 'center',
    marginTop: 8,
  },
  dest: {
    marginTop: 12,
    fontSize: 13,
    color: Colors.uberBlack,
  },
  driver: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.accent,
  },
});
