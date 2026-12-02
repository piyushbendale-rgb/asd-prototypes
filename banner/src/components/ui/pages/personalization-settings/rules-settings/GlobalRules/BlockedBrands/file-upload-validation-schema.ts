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
                    const parsedData = await parseCSV(value) as Array<{ [key: string]: string }>;

                    if (parsedData.length === 0) return this.createError({
                        message: translations.application!.validations.noRecordsFound,
                    });

                    if (parsedData.length > 3500) return this.createError({
                        message: translations.personalizationSettings!.maxProductLimitReached.replace('__limit__', '3,500')
                    });

                    for (const [index, row] of parsedData.entries()) {
                        if (row['SeedBrandID'] === undefined
                            || row['BlockedIDs'] === undefined
                            || row['BlockedIDs'].split(',').length === 0
                        ) {
                            return this.createError({
                                message: translations.personalizationSettings!.invalidCSVFileFormatMessage
                            });
                        }
                        if (!row['SeedBrandID']) {
                            return this.createError({
                                message: `${translations.personalizationSettings!.missingSeedCategory} - #${index + 2}`
                            });
                        }

                        if (!row['BlockedIDs']) {
                            return this.createError({
                                message: `${translations.personalizationSettings!.missingBlockedIds} - #${index + 2}`
                            });
                        }
                    }

                    return true;
                } catch (e) {
                    return false;
                }
            }
        ),
});
