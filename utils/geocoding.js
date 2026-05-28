import * as Location from 'expo-location';

export function formatAddress(result) {
  const parts = [
    result.name,
    result.street,
    result.streetNumber,
    result.district,
    result.subregion,
    result.city,
    result.region,
  ].filter((part, index, arr) => part && arr.indexOf(part) === index);

  return parts.join(', ') || 'Ubicación seleccionada';
}

export async function reverseGeocode(coords) {
  try {
    const results = await Location.reverseGeocodeAsync(coords);
    if (results.length > 0) {
      return formatAddress(results[0]);
    }
  } catch {
  }
  return `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`;
}

export async function geocodeAddress(query) {
  const trimmed = query.trim();
  if (trimmed.length < 3) return [];

  try {
    const results = await Location.geocodeAsync(trimmed);
    const limited = results.slice(0, 6);

    const places = await Promise.all(
      limited.map(async (result) => {
        const coords = {
          latitude: result.latitude,
          longitude: result.longitude,
        };
        const address = await reverseGeocode(coords);
        return { ...coords, address };
      })
    );

    return places;
  } catch {
    return [];
  }
}

export async function getCurrentCoordinates() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return null;

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}
