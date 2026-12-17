export interface Chapter { id: number; en: string; bn: string; color: string }

export const chapters: Chapter[] = [
  { id: 1, en: 'The World Has Changed', bn: 'পৃথিবী বদলে গেছে', color: '#53B7FF' },
  { id: 2, en: 'Understand AI Automation', bn: 'AI Automation বুঝি', color: '#34D9E8' },
  { id: 3, en: 'Real-World Projects', bn: 'বাস্তব Project', color: '#9B7BFF' },
  { id: 4, en: "Let's Build It", bn: 'চলুন তৈরি করি', color: '#28DFA0' },
  { id: 5, en: 'Client Hunting & Business', bn: 'Client ও Business', color: '#FFBD59' },
  { id: 6, en: 'Future & Career', bn: 'Future ও Career', color: '#398BFF' },
  { id: 7, en: 'The Final Decision', bn: 'চূড়ান্ত সিদ্ধান্ত', color: '#FF5D70' },
  { id: 0, en: 'Bonus Activity', bn: 'Bonus Activity', color: '#FFBD59' },
];

export const chapterById = (id: number) => chapters.find((c) => c.id === id) ?? chapters[0];
