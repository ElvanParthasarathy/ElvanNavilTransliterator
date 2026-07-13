import fs from 'fs';
import path from 'path';

const mapping: Record<string, string> = {
    'vivarangalaiullidu': 'tharavugalaiUllidu',
    'vivaramchaemippuvetri': 'tharavugalChaemippuVetri',
    'kooliRaseedhuThiruthi': 'koolipPatrucheettuThiruthi',
    'pudhiyaKooliRaseedhu': 'pudhiyaKoolipPatrucheettu',
    'pattuRaseedhuThiruthi': 'pattupPatrucheettuThiruthi',
    'pudhiyaPattuRaseedhu': 'pudhiyaPattupPatrucheettu'
};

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
let totalReplacements = 0;

for (const file of dartFiles) {
    let content = fs.readFileSync(file, 'utf-8');
    let fileModified = false;

    for (const oldKey of Object.keys(mapping)) {
        const newKey = mapping[oldKey];
        const regex = new RegExp(`(['"])${oldKey}\\1`, 'g');

        if (regex.test(content)) {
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
