import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { SUGGESTED_DESTINATIONS } from '@/data/mockData';
import { fetchSavedPlaces } from '@/services/places';
import { geocodeAddress } from '@/utils/geocoding';

export default function SearchModal() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchSavedPlaces().then(({ data }) => {
      setPlaces(
        data.map((p) => ({
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          icon: p.icon,
        }))
      );
      setLoading(false);
    });
  }, []);

  function selectDestination(address, lat, lng) {
    Keyboard.dismiss();
    router.replace({
      pathname: '/',
      params: {
        destination: address,
        ...(lat != null && lng != null
          ? { destLat: String(lat), destLng: String(lng) }
          : {}),
      },
    });
  }

  async function handleSearch() {
    if (query.trim().length < 3) return;

    setSearching(true);
    const results = await geocodeAddress(query);
    setSearchResults(results);
    setSearching(false);
  }

  const fallbackPlaces = SUGGESTED_DESTINATIONS.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    icon: p.icon,
  }));

  const displayPlaces = places.length > 0 ? places : fallbackPlaces;

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.uberBlack} />
        </Pressable>
        <TextInput
          style={styles.input}
          placeholder="Escribe una dirección..."
          placeholderTextColor={Colors.uberGray}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoFocus
        />
        <Pressable style={styles.searchBtn} onPress={handleSearch}>
          {searching ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Ionicons name="search" size={20} color="#FFF" />
          )}
        </Pressable>
      </View>

      <Pressable style={styles.mapLink} onPress={() => router.push('/pick-destination')}>
        <Ionicons name="map-outline" size={20} color={Colors.uberBlack} />
        <Text style={styles.mapLinkText}>Elegir punto en el mapa</Text>
        <Ionicons name="chevron-forward" size={18} color={Colors.uberGray} />
      </Pressable>

      <View style={styles.divider} />

      {searchResults.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Resultados</Text>
          <FlatList
            data={searchResults}
            keyExtractor={(item, i) => `${item.latitude}-${item.longitude}-${i}`}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [styles.destinationRow, pressed && styles.pressed]}
                onPress={() => selectDestination(item.address, item.latitude, item.longitude)}>
                <View style={styles.destIcon}>
                  <Ionicons name="location-outline" size={20} color={Colors.uberBlack} />
                </View>
                <Text style={styles.destTitle} numberOfLines={2}>
                  {item.address}
                </Text>
              </Pressable>
            )}
          />
          <View style={styles.divider} />
        </>
      )}

      <Text style={styles.sectionTitle}>Destinos guardados</Text>

      {loading ? (
        <ActivityIndicator color={Colors.uberBlack} style={styles.loader} />
      ) : (
        <FlatList
          data={displayPlaces}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [styles.destinationRow, pressed && styles.pressed]}
              onPress={() => selectDestination(item.subtitle ?? item.title)}>
              <View style={styles.destIcon}>
                <Ionicons
                  name={
                    item.icon === 'home'
                      ? 'home-outline'
                      : item.icon === 'briefcase'
                        ? 'briefcase-outline'
                        : 'location-outline'
                  }
                  size={20}
                  color={Colors.uberBlack}
                />
              </View>
              <View style={styles.destTextWrap}>
                <Text style={styles.destTitle}>{item.title}</Text>
                {item.subtitle ? (
                  <Text style={styles.destSubtitle} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                ) : null}
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    padding: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.uberBlack,
    paddingVertical: 12,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.uberBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: Colors.uberLightGray,
    borderRadius: 10,
  },
  mapLinkText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.uberGray,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  loader: {
    marginVertical: 20,
  },
  destinationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 14,
  },
  destIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.uberLightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  destTextWrap: {
    flex: 1,
  },
  destTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Colors.uberBlack,
  },
  destSubtitle: {
    fontSize: 13,
    color: Colors.uberGray,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.75,
  },
});
