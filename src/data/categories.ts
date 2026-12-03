export type Category = {
  id: string;
  name: string;
  image: string;
  emoji: string;
};

const tile = (color: string, label: string) =>
  `https://placehold.co/300x300/${color}/FFFFFF/png?text=${encodeURIComponent(label)}`;

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', emoji: '✏️', image: tile('2D6A4F', 'Stationery') },
  { id: 'snacks', name: 'Snacks', emoji: '🍪', image: tile('E76F51', 'Snacks') },
  { id: 'study-gear', name: 'Study Gear', emoji: '🎧', image: tile('264653', 'Study Gear') },
  { id: 'bottles', name: 'Bottles', emoji: '🥤', image: tile('2A9D8F', 'Bottles') },
  { id: 'room', name: 'Room Essentials', emoji: '💡', image: tile('B5838D', 'Room') },
  { id: 'lab', name: 'Lab Corner', emoji: '🧪', image: tile('6D597A', 'Lab') },
];
