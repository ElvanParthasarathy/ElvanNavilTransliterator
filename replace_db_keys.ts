import fs from 'fs';
import path from 'path';

const mapping: Record<string, string> = {
    'tholaipesi1': 'tholaipaesi1',
    'tholaipesi2': 'tholaipaesi2',
    'minnanchal': 'minnanjal',
    'anchalkuriyeedu': 'anjalKuriyeedu',
    'ovuru': 'oavuru',
    'agalaOvuru': 'agalaOavuru',
    'thallaippuVadivu': 'thalaippuVadivu',
    'thottranNiram': 'thoatraNiram'
};

const libDir = 'd:\\Projects\\Elvan Niril\\flutter\\lib';

function getAllDartFiles(dir: string, fileList: string[] = []): string[] {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllDartFiles(filePath, fileList);
        } else if (filePath.endsWith('.dart') && !filePath.endsWith('.g.dart') && !filePath.endsWith('.freezed.dart')) {
            fileList.push(filePath);
        }
    }
    return fileList;
}

const dartFiles = getAllDartFiles(libDir);
let totalReplacements = 0;

for (const file of dartFiles) {
    let content = fs.readFileSync(file, 'utf-8');
    let fileModified = false;

    for (const oldKey of Object.keys(mapping)) {
        const newKey = mapping[oldKey];
        // We replace exactly the old variable name with the new one. 
        // Need to match word boundaries to prevent partial matches like 'oldKeySomething'
        const regex = new RegExp(`\\b${oldKey}\\b`, 'g');

        if (regex.test(content)) {
            const matches = content.match(regex);
            totalReplacements += matches ? matches.length : 0;
            
            content = content.replace(regex, newKey);
            fileModified = true;
        }
    }

    if (fileModified) {
        fs.writeFileSync(file, content, 'utf-8');
        console.log(`Updated: ${file}`);
    }
}

console.log(`Done! Made ${totalReplacements} total replacements across the codebase.`);
