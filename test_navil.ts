import { transliterate } from './src/utils/transliterate';

const words = [
    "வணிகர்கள்", 
    "பொருள்", 
    "பட்டியல்", 
    "தரவு காப்பு செய்", 
    "கைவிடு",
    "உருவாக்கு",
    "அமைப்புகள்",
    "வெளியேறு",
    "முகப்பு",
    "படக் கருவி",
    "பதிவேற்று",
    "நிறுவனத்தின் பெயர்"
];

console.log("=== NAVIL VILI BETA TEST ===");

for (const word of words) {
    const m1 = transliterate(word, 'mode1');
    const m2 = transliterate(word, 'mode2');
    const simp = transliterate(word, 'simplified');
    console.log(`Tamil: ${word}`);
    console.log(`  Mode 1:     ${m1}`);
    console.log(`  Mode 2:     ${m2}`);
    console.log(`  Simplified: ${simp}`);
    console.log("----------------------------");
}
