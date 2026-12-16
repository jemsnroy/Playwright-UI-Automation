import path from 'path';
import fs from 'fs';

export function getTestDataFromJSON(filename: string, objectname: string): Record<string, string> {

    const filePath = path.resolve(process.cwd(), 'testdata', filename);

    const fileContent: string = fs.readFileSync(filePath, 'utf-8');

    const records: Record<string, string>[] = JSON.parse(fileContent);

    const testData = records.find((record: Record<string, string>) => { return record.objectname === objectname });

    if (!testData) {
        throw new Error(`Test da ta for objectname "${objectname}" not found in JSON file: ${filename}`);
    }

    return testData;

}
