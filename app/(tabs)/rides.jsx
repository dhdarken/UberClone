import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Platform,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { fetchUserRides } from '@/services/rides';
import { formatPrice, formatRideDate, statusLabel } from '@/utils/format';

export default function RidesScreen() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadRides = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    const { data } = await fetchUserRides();
    setRides(data);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRides();
    }, [loadRides])
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Text style={styles.title}>Actividad</Text>
      <Text style={styles.subtitle}>Tus viajes recientes</Text>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" color={Colors.uberBlack} />
      ) : (
        <FlatList
          data={rides}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, rides.length === 0 && styles.emptyList]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => loadRides(true)} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="car-outline" size={48} color={Colors.uberGray} />
              <Text style={styles.emptyTitle}>Sin viajes aún</Text>
              <Text style={styles.emptyText}>Pide tu primer viaje desde Inicio</Text>
            </View>
          }
          renderItem={({ item }) => <RideHistoryCard ride={item} />}
        />
      )}
    </SafeAreaView>
  );
}

function RideHistoryCard({ ride }) {
  const isCancelled = ride.status === 'cancelled';

  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <Ionicons name="car-outline" size={22} color={Colors.uberBlack} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.route} numberOfLines={1}>
          {ride.pickup_address} → {ride.dropoff_address}
        </Text>
        <Text style={styles.date}>{formatRideDate(ride.created_at)}</Text>
        <Text style={[styles.status, isCancelled && styles.statusCancelled]}>
          {statusLabel(ride.status)}
        </Text>
      </View>
      <Text style={[styles.price, isCancelled && styles.priceCancelled]}>
        {formatPrice(ride.price_cents)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.uberBlack,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.uberGray,
    marginTop: 4,
    marginBottom: 24,
  },
  loader: {
    marginTop: 40,
  },
  list: {
    paddingBottom: Platform.OS === 'ios' ? 30 : 35,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.uberBlack,
    marginTop: 12,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.uberGray,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.uberLightGray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  route: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  date: {
    fontSize: 13,
    color: Colors.uberGray,
    marginTop: 4,
  },
  status: {
    fontSize: 12,
    color: Colors.light.accent,
    marginTop: 4,
    fontWeight: '500',
  },
  statusCancelled: {
    color: Colors.uberGray,
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  priceCancelled: {
    color: Colors.uberGray,
    textDecorationLine: 'line-through',
  },
});
