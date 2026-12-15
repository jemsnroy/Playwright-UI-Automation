import * as xlsx from 'xlsx'; // Import the XLSX library to read Excel files
import path from 'path'; // Import path module to work with file and directory paths


/*const filePath = path.resolve(process.cwd(), 'testdata', 'dataList.xlsx');
const workbook = XLSX.readFile(filePath);
//const worksheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets["LOWER_ENV"];
const testData = XLSX.utils.sheet_to_json(worksheet, { blankrows: true });
if (!testData) {
    throw new Error("LOWER_ENV worksheet not found");
} else {
    console.log(testData);
}*/

export function getTestDataFromXLSX(filename: string, sheetname: string, objectname: string) {
    const filePath = path.resolve(process.cwd(), 'testdata', filename);
    const workbook = xlsx.readFile(filePath);
    const worksheet = workbook.Sheets[sheetname];

    if (!worksheet) {
        throw new Error(`Worksheet '${sheetname}' not found in ${filename}`);
    }

    const records: Record<string, string>[] = xlsx.utils.sheet_to_json(worksheet, { blankrows: true });

    const testdata = records.find((record: Record<string, string>) => { return record.objectname === objectname });

    if (!testdata) {
        throw new Error(`Test data '${objectname}' not found in sheet '${sheetname}' of ${filename}`);
    }
    return testdata;
}