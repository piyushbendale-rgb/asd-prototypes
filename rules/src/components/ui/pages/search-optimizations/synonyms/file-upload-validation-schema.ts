import * as Yup from 'yup';
import { parseCSV } from '@/utils/fileUpload';
import { SynonymsType } from '@/enums/synonyms-type';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, synonymsType: string) => Yup.object().shape({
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
                    const parsedData = await parseCSV(value) as {
                        terms: string;
                        enabled: boolean;
                        type: SynonymsType;
                        alternateTerms?: string;
                    }[];

                    if (parsedData.length === 0) return this.createError({
                        message: translations.application!.validations.noRecordsFound,
                    });

                    for (const item of parsedData) {
                        if (!item.terms || !item.enabled || !item.type) return false;
                        if (synonymsType === SynonymsType.ONEWAY && !item.alternateTerms) return false;
                    }

                    return true;
                } catch (e) {
                    return false;
                }
            }
        ),
});
