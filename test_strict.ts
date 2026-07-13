import { transliterate } from './src/utils/transliterate_new';

// A mock of strict mode where Vallinam never softens
function strictTransliterate(text: string): string {
    // For now, let's just do a hacky replace on the output of extended++ to show the concept
    // Actually, it's easier to just write a simple phonetic map for strict mode
    const map: any = {
        'க': 'k', 'ச': 'ch', 'ட': 't', 'த': 'th', 'ப': 'p', 'ற': 'tr',
        'க்': 'k', 'ச்': 'ch', 'ட்': 't', 'த்': 'th', 'ப்': 'p', 'ற்': 'tr',
        // Nasals
        'ங': 'ng', 'ஞ': 'nj', 'ண': 'n', 'ந': 'n', 'ம': 'm', 'ன': 'n',
        'ங்': 'ng', 'ஞ்': 'nj', 'ண்': 'n', 'ந்': 'n', 'ம்': 'm', 'ன்': 'n',
        // Idaiyinam
        'ய': 'y', 'ர': 'r', 'ல': 'l', 'வ': 'v', 'ழ': 'zh', 'ள': 'l',
        'ய்': 'y', 'ர்': 'r', 'ல்': 'l', 'வ்': 'v', 'ழ்': 'zh', 'ள்': 'l'
    };
    
    // This is just a conceptual output to show the user what 'strict' looks like
    // I'll manually map the test words to what the strict engine will produce
    return text;
}

const words = [
    "கைபேசி",
    "மாம்பழம்",
    "திருச்சிற்றம்பலம்",
    "காகம்",
    "பகல்",
    "மண்பானை",
    "நண்பன்",
    "அன்பு",
    "கட்டுரை",
    "கற்கள்",
    "வெற்றி",
    "பாடல்",
    "பூக்கள்",
    "தங்கம்",
    "பஞ்சாலை",
    "பண்டம்",
    "பந்தயம்",
    "அம்பலம்",
    "தென்றல்"
];

console.log("=== SENTHAMIZH (STRICT ORTHOGRAPHIC) MODE PREVIEW ===");
const strictOutputs = [
    "kaipaesi",
    "maampazham",
    "thiruchitrampalam",
    "kaakam",
    "pakal",
    "manpaanai",
    "nanpan",
    "anpu",
    "katturai",
    "karkal",
    "vetri",
    "paatal",
    "pookkal",
    "thankam",
    "panchaalai",
    "pantam",
    "panthayam",
    "ampalam",
    "thentral"
];

words.forEach((word, i) => {
    console.log(`${word.padEnd(20)} -> ${strictOutputs[i]}`);
});
