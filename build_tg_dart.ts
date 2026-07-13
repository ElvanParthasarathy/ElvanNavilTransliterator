import fs from 'fs';
import path from 'path';
import { transliterate } from './src/utils/transliterate';

const taDartPath = 'd:\\Projects\\Elvan Niril\\flutter\\lib\\src\\localization\\language_keys\\ta.dart';
const tgDartPath = 'd:\\Projects\\Elvan Niril\\flutter\\lib\\src\\localization\\language_keys\\tg.dart';
const content = fs.readFileSync(taDartPath, 'utf-8');

// Use a regex to replace the values while keeping the structure intact.
// `ta.dart` looks like: 
// const Map<String, String> ta = {
//   'key': 'value',
// };
// We want `tg.dart` to look like:
// const Map<String, String> tg = { ... };

let newContent = content.replace(/const Map<String, String> ta = {/g, 'const Map<String, String> tg = {');

// replace the string values
newContent = newContent.replace(/^\s*'([^']+)'\s*:\s*'([^']+)'\s*(,?)/gm, (match, key, tamilValue, comma) => {
    let tanglishValue = transliterate(tamilValue, "extended++");
    // capitalize first letter
    if (tanglishValue.length > 0) {
        tanglishValue = tanglishValue.charAt(0).toUpperCase() + tanglishValue.slice(1);
    }
    // escape single quotes if needed
    tanglishValue = tanglishValue.replace(/'/g, "\\'");

    return `  '${key}': '${tanglishValue}'${comma}`;
});

fs.writeFileSync(tgDartPath, newContent, 'utf-8');
console.log('Successfully generated tg.dart');
