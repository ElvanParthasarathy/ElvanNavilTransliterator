import fs from 'fs';
import path from 'path';

const mappingPath = 'tanglish_mapping.json';
const mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf-8'));

const libDir = 'd:\\Projects\\Elvan Niril\\flutter\\lib';

function getAllDartFiles(dir: string, fileList: string[] = []): string[] {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllDartFiles(filePath, fileList);
        } else if (filePath.endsWith('.dart')) {
            fileList.push(filePath);
        }
    }
    return fileList;
}

const dartFiles = getAllDartFiles(libDir);

// Sort keys by length descending to prevent partial replacements (e.g., replacing 'add' inside 'addProductBtn' - though exact match quotes prevents this)
const oldKeys = Object.keys(mapping).sort((a, b) => b.length - a.length);

console.log(`Found ${dartFiles.length} dart files. Starting replacement of ${oldKeys.length} keys...`);

let totalReplacements = 0;

for (const file of dartFiles) {
    let content = fs.readFileSync(file, 'utf-8');
    let fileModified = false;

    for (const oldKey of oldKeys) {
        const newKey = mapping[oldKey];
        if (oldKey === newKey) continue; // Skip if identical

        // We want to replace 'oldKey' or "oldKey" EXACTLY.
        // Regex: (['"])oldKey\1 -> $1newKey$1
        // Need to escape oldKey for regex just in case
        const escapedOldKey = oldKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(['"])${escapedOldKey}\\1`, 'g');

        if (regex.test(content)) {
            // Count occurrences
            const matches = content.match(regex);
            totalReplacements += matches ? matches.length : 0;
            
            content = content.replace(regex, `$1${newKey}$1`);
            fileModified = true;
        }
    }

    if (fileModified) {
        fs.writeFileSync(file, content, 'utf-8');
        console.log(`Updated: ${file}`);
    }
}

console.log(`Done! Made ${totalReplacements} total replacements across the codebase.`);
