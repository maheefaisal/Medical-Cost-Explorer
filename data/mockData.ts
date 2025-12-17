export type MedicalRecord = {
    id: number;
    age: number;
    sex: 'male' | 'female';
    bmi: number;
    children: number;
    smoker: boolean;
    region: 'southwest' | 'southeast' | 'northwest' | 'northeast';
    charges: number;
};

export const regions = ['southwest', 'southeast', 'northwest', 'northeast'] as const;

// Helper to generate random number in range
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Number((Math.random() * (max - min) + min).toFixed(2));

// Generate 500 mock records
export const generateMockData = (): MedicalRecord[] => {
    return Array.from({ length: 500 }, (_, i) => ({
        id: i + 1,
        age: random(18, 64),
        sex: Math.random() > 0.5 ? 'male' : 'female',
        bmi: randomFloat(15.96, 53.13),
        children: random(0, 5),
        smoker: Math.random() > 0.8, // 20% smokers
        region: regions[random(0, 3)],
        charges: randomFloat(1121.87, 63770.43),
    }));
};

// Singleton data store
export const mockData = generateMockData();
