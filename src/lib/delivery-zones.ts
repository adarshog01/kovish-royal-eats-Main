export interface DeliveryZone {
  zone: number;
  charge: number;
  sectors: string[];
}

export const deliveryZones: DeliveryZone[] = [
  { zone: 1, charge: 20, sectors: ['13', '14', '15'] },
  { zone: 2, charge: 25, sectors: ['10', '11', '12', '16', '15B', '16A'] },
  { zone: 3, charge: 30, sectors: ['8', '9', '17', '17A', '18', '18A', '18B', '19'] },
  { zone: 4, charge: 35, sectors: ['5', '6', '7', '21', '22', '23', '24', '25', '26', '26A'] },
  { zone: 5, charge: 40, sectors: [
    '1', '2', '4', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37',
    '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52',
    '58', '59', '60', '61', '62', '63', '64',
    '72', '73', '74', '75', '76', '77', '78',
    '81', '84', '85', '86',
    'M2', 'M3',
  ] },
];

export const getDeliveryCharge = (sector: string): number => {
  const zone = deliveryZones.find(z => z.sectors.includes(sector));
  return zone ? zone.charge : 0;
};

export const allSectors: string[] = deliveryZones.flatMap(z => z.sectors);
