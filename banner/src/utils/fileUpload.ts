import Papa from 'papaparse';

export const parseCSV = (file: File) => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const filteredData = results.data.filter((row: any) => {
                    return Object.values(row).some(value =>
                        value !== undefined && value !== null && typeof value === 'string' && value.trim() !== ''
                    );
                });
                resolve(filteredData);
            },
            error: (error) => {
                reject(error);
            }
        });
    });
};
