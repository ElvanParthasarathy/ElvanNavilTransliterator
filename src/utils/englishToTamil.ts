export function englishToTamil(text: string): string {
  const VOWELS: Record<string, string> = {
    'a': 'அ', 'aa': 'ஆ',
    'i': 'இ', 'ii': 'ஈ', 'ee': 'ஈ',
    'u': 'உ', 'oo': 'ஊ', 'uu': 'ஊ',
    'e': 'எ', 'ae': 'ஏ',
    'ai': 'ஐ', 'ei': 'ஐ',
    'o': 'ஒ', 'oa': 'ஓ', 'oh': 'ஓ',
    'au': 'ஔ', 'ou': 'ஔ', 'ow': 'ஔ'
  };

  const VOWEL_SIGNS: Record<string, string> = {
    'a': '', 'aa': 'ா',
    'i': 'ி', 'ii': 'ீ', 'ee': 'ீ',
    'u': 'ு', 'oo': 'ூ', 'uu': 'ூ',
    'e': 'ெ', 'ae': 'ே',
    'ai': 'ை', 'ei': 'ை',
    'o': 'ொ', 'oa': 'ோ', 'oh': 'ோ',
    'au': 'ௌ', 'ou': 'ௌ', 'ow': 'ௌ'
  };

  const CONSONANTS: Record<string, string> = {
    'k': 'க்', 'c': 'க்', 'g': 'க்', 
    'ng': 'ங்',
    'ch': 'ச்',
    'j': 'ஜ்',
    'nj': 'ஞ்',
    't': 'ட்', 'd': 'ட்',
    'N': 'ண்',
    'th': 'த்', 'dh': 'த்',
    'nth': 'ந்த்', 'ndh': 'ந்த்',
    'nd': 'ண்ட்',
    'n': 'ன்',
    'p': 'ப்', 'b': 'ப்',
    'm': 'ம்',
    'y': 'ய்',
    'r': 'ர்', 'R': 'ற்', 'tr': 'ற்', 'dr': 'ற்',
    'l': 'ல்', 'L': 'ள்',
    'zh': 'ழ்', 'z': 'ழ்',
    'v': 'வ்', 'w': 'வ்',
    'sh': 'ஷ்', 's': 'ஸ்', 'h': 'ஹ்',
    'f': 'ஃப்' // common tanglish borrow
  };

  // Pre-sort keys by length strictly to match ndh before n, etc.
  const ALL_KEYS = [...Object.keys(VOWELS), ...Object.keys(CONSONANTS)]
                   .sort((a, b) => b.length - a.length);

  return text.split(/([^a-zA-Z]+)/).map(token => {
    if (!/^[a-zA-Z]+$/.test(token)) return token; // Keep punctuation/spaces as is

    let out = "";
    let i = 0;
    let lastType: 'V' | 'C' | null = null;
    let wordStart = true;
    
    while (i < token.length) {
      let match = null;
      let isVowel = false;
      
      // Greedy search in all keys
      for (const key of ALL_KEYS) {
        // Case-sensitive exact match helps with `N`, `L`, `R`
        if (token.substr(i, key.length) === key) {
           match = key;
           isVowel = key in VOWELS;
           break;
        }
        // Fallback: case-insensitive if user typed lowercased (but our keys are stored lowercase mostly, except N, L, R)
        if (key === key.toLowerCase() && token.substr(i, key.length).toLowerCase() === key) {
           match = key;
           isVowel = key in VOWELS;
           break;
        }
      }
      
      if (!match) {
        // Did not match any known tanglish pattern, just spit it verbatim
        out += token[i];
        i++;
        lastType = null;
        wordStart = false;
        continue;
      }
      
      if (isVowel) {
        const lowerMatch = match.toLowerCase();

        // Specific Tanglish rule: 'i' at the very end or after a vowel often acts as 'ய்'
        if (lowerMatch === 'i' && lastType === 'V') {
          out += 'ய்';
          lastType = 'C';
        } else if (lastType === 'C') {
          // It follows a consonant, strip the pulli ('்') and add the sign
          if (out.endsWith('்')) {
            out = out.slice(0, -1) + VOWEL_SIGNS[lowerMatch];
          } else {
            out += VOWELS[lowerMatch];
          }
          lastType = 'V';
        } else {
          // Word start or standalone
          out += VOWELS[lowerMatch];
          lastType = 'V';
        }
      } else {
        // It's a consonant
        let cons = CONSONANTS[match] || CONSONANTS[match.toLowerCase()];
        
        // Contextual start adjustments
        if (match.toLowerCase() === 'n' && wordStart) {
           cons = 'ந்';
        }
        
        out += cons;
        lastType = 'C';
      }
      
      wordStart = false;
      i += match.length;
    }
    return out;
  }).join('');
}
