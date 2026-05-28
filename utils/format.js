const RIDE_PRICES = {
  uberx: 8500,
  comfort: 12000,
  xl: 16500,
};

export function getRidePriceCents(rideType) {
  return RIDE_PRICES[rideType] ?? RIDE_PRICES.uberx;
}

export function formatPrice(cents) {
  if (cents === 0) return '$0';
  return `$${Math.round(cents / 100)}`;
}

export function formatRideDate(isoDate) {
  const date = new Date(isoDate);
  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getInitials(name) {
  if (!name?.trim()) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function statusLabel(status) {
  const labels = {
    requested: 'Solicitado',
    accepted: 'Aceptado',
    in_progress: 'En curso',
    completed: 'Completado',
    cancelled: 'Cancelado',
  };
  return labels[status] ?? status;
}
