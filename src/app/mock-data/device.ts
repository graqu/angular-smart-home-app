import { Device } from '../interfaces/device';

export const DEVICES: Device[] = [
  {
    id: 1,
    roomId: 1,
    name: 'Telewizor',
    icon: 'tv',
    status: true,
    charUuid: 'uuid-tv-001',
  },
  {
    id: 2,
    roomId: 1,
    name: 'Lampa stojąca',
    icon: 'lamp',
    status: false,
  },
  {
    id: 3,
    roomId: 1,
    name: 'Soundbar',
    icon: 'speaker',
    status: true,
  },
  {
    id: 4,
    roomId: 2,
    name: 'Lampka nocna',
    icon: 'bed-lamp',
    status: false,
  },
  {
    id: 5,
    roomId: 2,
    name: 'Oczyszczacz powietrza',
    icon: 'air-purifier',
    status: true,
    charUuid: 'uuid-air-002',
  },
  {
    id: 6,
    roomId: 3,
    name: 'Ekspres do kawy',
    icon: 'coffee-machine',
    status: false,
  },
];