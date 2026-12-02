import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { parseCSV } from '@/utils/fileUpload';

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
                    const parsedData: Array<
                        {
                            terms: string;
                            url?: string
                        }
                    > = await parseCSV(value) as Array<
                        {
                            terms: string;
                            url?: string
                        }
                    >;

                    if (parsedData.length === 0) return this.createError({
                        message: translations.application!.validations.noRecordsFound,
                    });

                    for (const item of parsedData) {
                        if (!item.terms || !item.url) return false;
                        if (item.terms.split(',').includes('')) return false;

                    }

                    return true;
                } catch (e) {
                    return false;
                }
            }
        ),
});
