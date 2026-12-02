import * as Yup from 'yup';
import { parseCSV } from '@/utils/fileUpload';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    csvFile: Yup.mixed()
        .required(translations.application!.validations.noFileSelected)
        .test('fileSelected', translations.application!.validations.noFileSelected, (value: any) => value && value.name !== '')
        .test('fileFormat', translations.application!.validations.fileFormat, (value: any) => value && value.type === 'text/csv')
        .test('fileEmpty', translations.application!.validations.emptyFile, (value: any) => value && value.size > 0)
        .test('fileSize', translations.application!.validations.fileSize, (value: any) => value && value.size <= 1 * 1024 * 1024) // 1 MB in bytes
        .test(
            'fileValidation',
            translations.application!.validations.invalidData,
            async function (value: any) {
                if (!value) return false;

                try {
                    const parsedData = await parseCSV(value) as Array<{
                        Phone: string;
                        Email: string;
                        'Opt-In Time': string;
                        'Eligible for Text Marketing': string;
                        'Opt-Out Time': string;
                    }>;

                    if (!parsedData.length) {
                        return this.createError({
                            message: translations.application!.validations.noRecordsFound
                        });
                    }

                    for (const row of parsedData) {
                        // Required fields
                        if (!row.Phone || !row.Email) return false;

                        // Phone validation (basic E.164 check)
                        if (!/^\+\d{10,15}$/.test(row.Phone)) return false;

                        // Email validation
                        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.Email)) return false;

                        // Eligible for Text Marketing must be TRUE or FALSE
                        if (
                            row['Eligible for Text Marketing'] !== 'TRUE' &&
                            row['Eligible for Text Marketing'] !== 'FALSE'
                        ) {
                            return false;
                        }

                        // Date validation (if present)
                        const optIn = Date.parse(row['Opt-In Time']);
                        const optOut = row['Opt-Out Time']
                            ? Date.parse(row['Opt-Out Time'])
                            : NaN;

                        if (isNaN(optIn)) return false;
                        if (row['Opt-Out Time'] && isNaN(optOut)) return false;
                    }
                    return true;
                } catch (e) {
                    return false;
                }
            }
        ),
});
