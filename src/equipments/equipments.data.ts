export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS 90D', type: 'camera', status: 'available', pricePerDay: 500, year: 2562 },
  { id: 2, name: 'Sony A6400', type: 'camera', status: 'borrowed', pricePerDay: 450, year: 2563 },
  { id: 3, name: 'Dell Latitude 5420', type: 'laptop', status: 'available', pricePerDay: 300, year: 2564 },
  { id: 4, name: 'MacBook Air M1', type: 'laptop', status: 'borrowed', pricePerDay: 400, year: 2564 },
  { id: 5, name: 'Arduino Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 100, year: 2565 },
  { id: 6, name: 'Raspberry Pi Sensor Pack', type: 'sensor', status: 'repair', pricePerDay: 120, year: 2565 },
  { id: 7, name: 'Epson EB-X06', type: 'projector', status: 'available', pricePerDay: 350, year: 2563 },
  { id: 8, name: 'BenQ MX560', type: 'projector', status: 'borrowed', pricePerDay: 320, year: 2562 },
  { id: 9, name: 'Nikon D7500', type: 'camera', status: 'repair', pricePerDay: 480, year: 2561 },
  { id: 10, name: 'HP ProBook 440', type: 'laptop', status: 'available', pricePerDay: 280, year: 2566 },
];