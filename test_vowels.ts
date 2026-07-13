import { transliterate } from './src/utils/transliterate';

const words = [
    "பாடல்", // paadal
    "வீடு",   // veedu
    "நூல்",   // nool
    "ஆசை",  // aasai
    "நிலா"   // nilaa (ends with aa, simplified might make it nila)
];

console.log("=== EXTENDED VOWELS TEST ===");

for (const word of words) {
    const m1 = transliterate(word, 'mode1');
    const simp = transliterate(word, 'simplified');
    console.log(`Tamil: ${word}`);
    console.log(`  Mode 1:     ${m1}`);
    console.log(`  Simplified: ${simp}`);
    console.log("----------------------------");
}
