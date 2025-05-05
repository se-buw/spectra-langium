import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename: string = fileURLToPath(import.meta.url);
const __dirname: string = path.dirname(__filename);

const dwyerPatternsPath: string = path.join(__dirname, '../language/DwyerPatterns.js');
const validatorPath: string = path.join(__dirname, '../language/spectra-validator2.js');
const patternRegex: RegExp = /pattern\s+(\w+)\s*\(/g;

try {
    // Read DwyerPatterns.ts
    const dwyerContent: string = fs.readFileSync(dwyerPatternsPath, 'utf8');

    // Extract pattern names
    const patternNames: string[] = [];
    let match: RegExpExecArray | null;
    while ((match = patternRegex.exec(dwyerContent)) !== null) {
        // Ensure the capture group exists before pushing
        if (match[1]) {
            patternNames.push(match[1]);
        }
    }

    if (patternNames.length === 0) {
        console.warn('No pattern names found in DwyerPatterns.ts. Validator file not updated.');
        process.exit(0);
    }

    const setContent: string = `new Set([\n    '${patternNames.join("',\n    '")}'\n])`;

    // Read spectra-validator.ts
    let validatorContent: string = fs.readFileSync(validatorPath, 'utf8');

    // Replace the existing Set definition
    const validatorRegex: RegExp = /const\s+dwyerPatternNames\s*=\s*new\s+Set\s*\(\s*\[.*?\]\s*\)\s*;/s;
    if (validatorRegex.test(validatorContent)) {
        validatorContent = validatorContent.replace(validatorRegex, `const dwyerPatternNames = ${setContent};`);

        // Write the updated content back to spectra-validator.ts
        fs.writeFileSync(validatorPath, validatorContent, 'utf8');
        console.log(`Successfully updated dwyerPatternNames in ${validatorPath}`);
    } else {
        console.error(`Could not find 'const dwyerPatternNames = new Set(...);' in ${validatorPath}. File not updated.`);
        process.exit(1);
    }

} catch (error) {
    console.error('Error processing files:', error);
    process.exit(1);
}