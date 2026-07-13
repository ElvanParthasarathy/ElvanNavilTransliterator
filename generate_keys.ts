import { transliterate } from './src/utils/transliterate';
import * as fs from 'fs';

// Read ta.dart
const taDartPath = 'd:\\Projects\\Elvan Niril\\flutter\\lib\\src\\localization\\language_keys\\ta.dart';
const taContent = fs.readFileSync(taDartPath, 'utf-8');

// Regex to extract key-value pairs
const regex = /'([^']+)'\s*:\s*'([^']+)'/g;
let match;
const keysMap: Record<string, string> = {};

function toCamelCase(str: string): string {
    return str.replace(/[^a-zA-Z0-9 ]/g, '')
              .split(' ')
              .filter(w => w.length > 0)
              .map((word, index) => {
                  if (index === 0) return word.toLowerCase();
                  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
              })
              .join('');
}

// Manual overrides for specific compound words and user rules
const OVERRIDES: Record<string, string> = {
    'கைபேசி': 'kaipaesi',
    'மண்பானை': 'manpaanai',
    'படக் கருவி': 'nizhali',
    'பதிவேற்று': 'padhivaetru',
    'உங்கள் பட்டியல்கள் & GST, எளிதாக்கப்பட்டது.': 'pattiyalGstElidhu',
    'நிறிளை தொடங்க கீழ் உள்ள பொத்தானை தட்டவும்': 'nirilThodanga',
    'பெருமளவு 5 தன்னுருக்கள் மட்டுமே': 'perumalavu5Thannuru',
    'தேக்ககத்தை அழி, கணக்கு பாதுகாப்பு': 'thaekkagathaiAzhi',
    'தரவு ஆவணங்களில் சேமிக்கப்பட்டது.': 'tharavuChaemippuVetri',
    'நிறுவன முகவரி தரவுகள்': 'mugavariTharavugal',
    'GST பிரிப்புகளைக் காட்டு': 'gstPirippugal',
    'வெற்றிகரமாக வெளியேற்றப்பட்டது': 'veliyaetramVetri',
    'தரவு வெற்றிகரமாக அழிக்கப்பட்டது.': 'azhippuVetri',
    'வெற்றிகரமாகச் சேமிக்கப்பட்டது': 'chaemippuVetri',
    'தரவு வெற்றிகரமாக மீட்டெடுக்கப்பட்டது!': 'meetteduppuVetri',
    'தரவுகள் வெற்றிகரமாக சேமிக்கப்பட்டன': 'vivaramChaemippuVetri',
    'உங்கள் கணக்குப் பகுதியைத் தேர்ந்தெடுக்கவும்': 'kanakkupPagudhi',
    'அலுவல் கையொப்பத்தின் பெயர்': 'aluvalKaiyoppam',
    'அனைத்து விவரங்களையும் உள்ளிடவும்.': 'vivarangalaiUllidu',
    'பட்டியலில் எம்மொழியை பயன்படுத்த வேண்டும்?': 'pattiyalMozhi',
    'வழக்கமான GST பட்டியல்களுக்குப் பயன்படுத்தப்படும்.': 'gstPattiyalukku',
    'கூலி பட்டியல்கள் மற்றும் பற்றுச்சீட்டுகளுக்குப் பயன்படுத்தப்படும்.': 'kooliPattiyalukku',
    'செயலியின் பதிப்பு மற்றும் தரவுகள்': 'cheyaliPadhippu',
    'தரவுகளை முற்றிலும் அழிக்கவும்.': 'tharavaiAzhi',
    'செங்குத்து / அகலமான ஓவுரு': 'agalamaanaOavuru',
    'படத்தின் மூலத்தைத் தேர்ந்தெடுக்கவும்': 'padamMoolam',
    'கூலிப் பட்டியல் திருத்தி (தொழிலாளர் முறை)': 'kooliPattiyalThiruthi',
    'பட்டுப் பட்டியல் திருத்தி (GST முறை)': 'pattuPattiyalThiruthi',
    'தேவையான அனைத்து வணிகப் பெயர்களையும் உள்ளிடவும்.': 'vanigaPeyaraiUllidu'
};

const finalMapping: Record<string, string> = {};
const report: string[] = [];
report.push('| Old English Key | Tamil Value | New Tanglish Key |');
report.push('| :--- | :--- | :--- |');

while ((match = regex.exec(taContent)) !== null) {
    const oldKey = match[1];
    const taValue = match[2];
    
    // 1. Transliterate using extended++
    let tanglishRaw = OVERRIDES[taValue];
    if (!tanglishRaw) {
        tanglishRaw = transliterate(taValue, 'extended++' as any);
        
        // Let's do a tiny bit of post-processing for very common compound words if needed
        tanglishRaw = tanglishRaw.replace(/kaibaesi/g, 'kaipaesi');
        tanglishRaw = tanglishRaw.replace(/manbaanai/g, 'manpaanai');
    }

    // 2. Convert to camelCase
    let newKey = toCamelCase(tanglishRaw);
    
    // 3. Pothan rule (if it's a button)
    if (oldKey.toLowerCase().includes('btn') || newKey.toLowerCase().includes('ptn')) {
        // Remove any existing Ptn/Btn/pothan and append Ptn explicitly
        newKey = newKey.replace(/btn/gi, '').replace(/ptn/gi, '').replace(/pothan/gi, '');
        newKey += 'Ptn';
    }

    // Edge case if key gets empty
    if (!newKey) newKey = oldKey;
    
    finalMapping[oldKey] = newKey;
    report.push(`| \`${oldKey}\` | ${taValue} | \`${newKey}\` |`);
}

fs.writeFileSync('tanglish_mapping.json', JSON.stringify(finalMapping, null, 2));
fs.writeFileSync('C:\\Users\\jaipr\\.gemini\\antigravity\\brain\\16ba4cb0-b683-4130-a37b-681875065d6e\\tanglish_mapping_report.md', '# Generated Tanglish Keys\n\n' + report.join('\n'));

console.log("Mapping generation complete.");
