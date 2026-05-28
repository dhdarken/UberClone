export const RIDE_TYPES = [
  {
    id: 'uberx',
    name: 'UberX',
    description: 'Viajes económicos para el día a día',
    eta: '3 min',
    price: '$85',
    icon: 'car',
  },
  {
    id: 'comfort',
    name: 'Comfort',
    description: 'Autos más amplios y cómodos',
    eta: '5 min',
    price: '$120',
    icon: 'car-side',
  },
  {
    id: 'xl',
    name: 'UberXL',
    description: 'Hasta 6 pasajeros',
    eta: '7 min',
    price: '$165',
    icon: 'users',
  },
];

export const RIDE_HISTORY = [
  {
    id: '1',
    from: 'Av. Reforma 222',
    to: 'Aeropuerto Internacional',
    date: '24 may 2026 · 14:30',
    price: '$320',
    status: 'completed',
  },
  {
    id: '2',
    from: 'Centro Histórico',
    to: 'Polanco',
    date: '22 may 2026 · 09:15',
    price: '$95',
    status: 'completed',
  },
  {
    id: '3',
    from: 'Condesa',
    to: 'Santa Fe',
    date: '20 may 2026 · 18:45',
    price: '$0',
    status: 'cancelled',
  },
];

export const SUGGESTED_DESTINATIONS = [
  { id: '1', title: 'Casa', subtitle: 'Calle Principal 123', icon: 'home' },
  { id: '2', title: 'Trabajo', subtitle: 'Torre Corporativa, Piso 12', icon: 'briefcase' },
  { id: '3', title: 'Gym', subtitle: 'Av. Fitness 45', icon: 'fitness' },
];
