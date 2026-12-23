export interface JlptLevel {
  level: string;
  summary: string;
  sections: string;
  minutes: number;
  passMark: number;
  sectionMinimum: string;
}

const threeSections = "19/60 untuk tiap bagian";
const twoSections = "38/120 pengetahuan bahasa dan membaca, 19/60 menyimak";

export const jlptLevels: JlptLevel[] = [
  { level: "N5", summary: "Memahami sebagian bahasa Jepang dasar: hiragana, katakana, dan kanji sederhana.", sections: "Kosakata 20, tata bahasa dan membaca 40, menyimak 30", minutes: 90, passMark: 80, sectionMinimum: twoSections },
  { level: "N4", summary: "Memahami bahasa Jepang dasar, termasuk percakapan sehari-hari yang agak lambat.", sections: "Kosakata 25, tata bahasa dan membaca 55, menyimak 35", minutes: 115, passMark: 90, sectionMinimum: twoSections },
  { level: "N3", summary: "Memahami bahasa Jepang dalam situasi sehari-hari sampai batas tertentu.", sections: "Kosakata 30, tata bahasa dan membaca 70, menyimak 40", minutes: 140, passMark: 95, sectionMinimum: threeSections },
  { level: "N2", summary: "Memahami bahasa Jepang sehari-hari, ditambah bacaan dan percakapan yang lebih luas.", sections: "Pengetahuan bahasa dan membaca 105, menyimak 50", minutes: 155, passMark: 90, sectionMinimum: threeSections },
  { level: "N1", summary: "Memahami bahasa Jepang dalam beragam situasi, termasuk tulisan yang abstrak dan kompleks.", sections: "Pengetahuan bahasa dan membaca 110, menyimak 55", minutes: 165, passMark: 100, sectionMinimum: threeSections },
];
