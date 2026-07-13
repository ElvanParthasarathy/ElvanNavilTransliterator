import fs from 'fs';
import path from 'path';
import { transliterate } from './src/utils/transliterate';

const taDartPath = 'd:\\Projects\\Elvan Niril\\flutter\\lib\\src\\localization\\language_keys\\ta.dart';
const content = fs.readFileSync(taDartPath, 'utf-8');

// A very basic parser to grab the keys and values from ta.dart
// Match lines like:   'someKey': 'Some Value',
const regex = /^\s*'([^']+)'\s*:\s*'([^']+)'\s*,/gm;
let match;
const tanglishDict: Record<string, string> = {};

while ((match = regex.exec(content)) !== null) {
    const key = match[1];
    const tamilValue = match[2];
    
    // Convert to Tanglish using extended++ mode, preserving spaces and punctuation.
    // The engine handles words. We should map over words.
    // wait, does navilVili handle full sentences? Yes, it handles full sentences.
    
    let tanglishValue = transliterate(tamilValue, "extended++");

    // Let's capitalize the first letter of the sentence for better UI presentation.
    tanglishValue = tanglishValue.charAt(0).toUpperCase() + tanglishValue.slice(1);
    
    tanglishDict[key] = tanglishValue;
}

// Format the output to show the user
let mdOutput = '# Proposed Tanglish (தமிங்கலம்) Translations\n\n';
mdOutput += '| Key | Pure Tamil | Tanglish (Generated) |\n';
mdOutput += '| :--- | :--- | :--- |\n';

// To display the original tamil value as well, let's parse again
let match2;
const regex2 = /^\s*'([^']+)'\s*:\s*'([^']+)'\s*,/gm;
while ((match2 = regex2.exec(content)) !== null) {
    const key = match2[1];
    const tamilValue = match2[2];
    const tanglishValue = tanglishDict[key];
    mdOutput += `| \`${key}\` | ${tamilValue} | **${tanglishValue}** |\n`;
}

fs.writeFileSync('C:\\Users\\jaipr\\.gemini\\antigravity\\brain\\16ba4cb0-b683-4130-a37b-681875065d6e\\tanglish_ui_strings.md', mdOutput, 'utf-8');
console.log('Generated tanglish_ui_strings.md in artifacts');
