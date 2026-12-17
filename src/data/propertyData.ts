/** SAMPLE DATA — fictional property listings used by the workflow simulator. */
export interface Property { id: string; name: string; location: string; price: number; type: string; beds: number }

export const properties: Property[] = [
  { id: 'P-101', name: 'Green Villa', location: 'Dhanmondi', price: 7500000, type: 'Apartment', beds: 3 },
  { id: 'P-102', name: 'Lake View', location: 'Uttara', price: 8500000, type: 'Apartment', beds: 3 },
  { id: 'P-103', name: 'City Heights', location: 'Mirpur', price: 6200000, type: 'Apartment', beds: 2 },
];

export const fmtTaka = (n: number) => {
  if (n >= 10000000) return `${(n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 2)} কোটি`;
  return `${Math.round(n / 100000)} লাখ`;
};

export const sampleLead = {
  name: 'Rahim',
  budget: 8000000,
  location: 'Dhanmondi',
  propertyType: 'Apartment',
  phone: '+8801•••••••42',
};
