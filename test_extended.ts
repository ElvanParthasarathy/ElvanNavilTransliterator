import { transliterate } from './src/utils/transliterate_new';

const paragraph = `
ஓவியம் தீட்டிய அழகிய மங்கை, ஊருக்குச் சென்றாள். 
பாப்பா பால் குடித்தாள், கீரை விற்றாள். 
பூமி உருண்டை, மேகம் கறுத்தது. 
கைபேசி கொண்டு தொடர்பு கொள்க, சோலைவனம் அழகானது. 
ஒட்டகம் பாலைவனத்தில் நடக்கிறது, பௌர்ணமி நிலா வெளிச்சம் தருகிறது. 
ஓடி விளையாடு பாப்பா, நீ ஓய்ந்திருக்க லாகாது. 
ஒன்று, ஓநாய்கள், ஏணி, எலி, ஐந்து, ஒளவையார்.
ஆசை அளவோடு இருக்க வேண்டும். 
கடல் அலை ஓய்வதில்லை, காகம் கரைகிறது.
`;

console.log("=== AGGRESSIVE VOWEL TEST (EXTENDED++ MODE) ===");
console.log("TAMIL PARAGRAPH:\n" + paragraph);

const resultSimp = transliterate(paragraph, 'simplified');
console.log("\nTRANSLITERATED (SIMPLIFIED):\n" + resultSimp);

const resultExt = transliterate(paragraph, 'extended++' as any);
console.log("\nTRANSLITERATED (EXTENDED++):\n" + resultExt);
