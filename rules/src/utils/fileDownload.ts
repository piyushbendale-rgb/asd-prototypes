import Papa from 'papaparse';
import { Synonyms } from '@/models/Synonyms';
import { flattenArrays } from '@/utils/array';
import { getCurrentDate } from '@/utils/date';
import writeXlsxFile from 'write-excel-file/universal';

const excelStyles = {
    fontSize: 12,
    fontFamily: 'Calibiri',
};

export async function exportToCSV(jsonData: any, filename: string) {
    const csvData = Papa.unparse(jsonData);

    const blob = new Blob(['\uFEFF' + csvData], { type: 'text/csv; charset=utf-8' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename + '.csv');
    document.body.appendChild(a);

    // Use a Promise to handle the download
    await new Promise<void>((resolve) => {
        a.addEventListener('click', () => {
            // This ensures the download starts
            setTimeout(() => {
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                resolve();
            }, 100);
        }, { once: true });
        a.click();
    });
}

function isString(value: any): value is string {
    return typeof value === 'string';
}

function formatExcelCols(json: any[]): any[] {
    const widthArr: any[] = Object.keys(json[0]).map(key => ({
        value: key,
        ...excelStyles,
        width: key.length + 2 // plus 2 to account for short object keys
    }));

    for (let i = 0; i < json.length; i++) {
        const value = Object.values(json[i]);
        for (let j = 0; j < value.length; j++) {
            const element = value[j] as string | null | undefined;
            if (element !== null && element !== undefined && isString(element) && element.length > widthArr[j].width) {
                widthArr[j].width = element.length;
            } else if (element !== null && element !== undefined && !isString(element)) {
                // Handle cases where element is not a string (possibly handle other types as needed)
                const stringValue = String(element); // Convert element to string
                if (stringValue.length > widthArr[j].width) {
                    widthArr[j].width = stringValue.length;
                }
            }
        }
    }

    return widthArr;
}

export const exportToSpreadSheet = async (data: Synonyms[], filename: string) => {
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';
    const flattenedData = data.map(item => flattenArrays(item));
    const columns = formatExcelCols(flattenedData);

    const formattedData = flattenedData.map(item => {
        return Object.keys(item).map(k =>
        (
            {
                type: typeof item[k as keyof Synonyms] === 'number' ? Number : String,
                value: item[k as keyof Synonyms],
                ...excelStyles
            }
        )
        );
    });
    const excelBuffer = await writeXlsxFile(
        [columns, ...formattedData],
        {
            columns
        }
    );

    // Create Blob and download link
    const dataBlob = new Blob([excelBuffer], { type: fileType });
    const url = URL.createObjectURL(dataBlob);

    // Create an <a> element to trigger download
    const a = document.createElement('a');
    a.href = url;
    a.download = filename + fileExtension;
    a.style.display = 'none';
    document.body.appendChild(a);

    // Click the element to start download
    a.click();

    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

export function generateFilename(feature: string, siteId: string): string {
    const date = getCurrentDate();
    return `SMC-${feature}-${siteId}-${date}`;
}
