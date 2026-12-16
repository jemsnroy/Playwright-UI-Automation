import * as fs from 'fs';  // fs provide file system operations
import path from "path";  // path provide utilities for working with file and directory paths
import { parse } from 'csv-parse/sync';  // parse provide CSV parsing functionality


//const csvFilePath = path.resolve(__dirname, '../testdata/dataList.csv');

export function getTestDataFromCSV(filename: string, objectname: string): Record<string, string>{

    const csvFilePath = path.resolve(process.cwd(), 'testdata',filename); // Resolve the full path to the CSV file based on the current working directory and the testdata folder.
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8'); // Read the content of the CSV file as a string.

    const records: Record<string, string>[] = parse(fileContent, { // Parse the CSV content into an array of records, each represented as an object with column headers as keys.
        columns: true, // Treat the first row as column headers
        skip_empty_lines: true, // Skip empty lines in the CSV file
        trim: true // Trim whitespace from each field
    });

    const testData = records.find((record: Record<string, string>) => {return record.objectname === objectname}); // Find the record that matches the specified objectname.

    console.log(`Reading test data for objectname "${objectname}" from CSV file: ${filename}`);

    if (!testData) {
        throw new Error(`Test da ta for objectname "${objectname}" not found in CSV file: ${filename}`);
    }

    return testData;
}