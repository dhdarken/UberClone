import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';

const iconMap = {
  car: 'car-outline',
  'car-side': 'car-sport-outline',
  users: 'people-outline',
};

export default function RideTypeCard({ ride, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && styles.cardPressed,
      ]}>
      <View style={styles.iconWrap}>
        <Ionicons name={iconMap[ride.icon]} size={28} color={Colors.uberBlack} />
      </View>
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.name}>{ride.name}</Text>
          <Text style={styles.eta}>{ride.eta}</Text>
        </View>
        <Text style={styles.description} numberOfLines={1}>
          {ride.description}
        </Text>
      </View>
      <Text style={styles.price}>{ride.price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  cardSelected: {
    borderColor: Colors.uberBlack,
    backgroundColor: Colors.uberLightGray,
  },
  cardPressed: {
    opacity: 0.85,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.uberLightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  eta: {
    fontSize: 13,
    color: Colors.uberGray,
  },
  description: {
    fontSize: 13,
    color: Colors.uberGray,
    marginTop: 2,
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.uberBlack,
    marginLeft: 8,
  },
});
