import { transliterate } from './src/utils/transliterate_new';

const words = [
    // Compound words (where softening shouldn't happen)
    "கைபேசி",         // Expected: kaipaesi (Engine gives: kaibaesi?)
    "மாம்பழம்",       // Expected: maambazham
    "திருச்சிற்றம்பலம்", // Expected: thiruchitrambalam
    "காகம்",          // Expected: kaagam or kaakam?
    "பகல்",           // Expected: pagal
    "மண்பானை",        // Expected: manpaanai
    "நண்பன்",         // Expected: nanban
    "அன்பு",          // Expected: anbu
    "கட்டுரை",         // Expected: katturai
    "கற்கள்",          // Expected: karkal
    "வெற்றி",         // Expected: vetri
    "பாடல்",          // Expected: paadal
    "பூக்கள்",         // Expected: pookkal
    "தங்கம்",          // Expected: thangam
    "பஞ்சாலை",        // Expected: panjaalai
    "பண்டம்",         // Expected: pandam
    "பந்தயம்",        // Expected: pandhayam
    "அம்பலம்",        // Expected: ambalam
    "தென்றல்"         // Expected: thendral
];

console.log("=== TOLKAPPIYAM PHONETICS TEST ===");

for (const word of words) {
    const res = transliterate(word, 'extended++' as any);
    console.log(`${word.padEnd(20)} -> ${res}`);
}
