import { Room } from '../interfaces/room';

export const ROOMS: Room[] = [
  {
    id: 1,
    name: 'Salon',
    deviceCount: 3,
    image: 'living-room.jpg',
    selected: true,
  },
  {
    id: 2,
    name: 'Sypialnia',
    deviceCount: 2,
    image: 'bedroom.jpg',
  },
  {
    id: 3,
    name: 'Kuchnia',
    deviceCount: 1,
    image: 'kitchen.jpg',
  },
];