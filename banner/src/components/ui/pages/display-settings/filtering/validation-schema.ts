import * as Yup from 'yup';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import { Translations } from '@/store/translations/translation-types';
import { facetPresets, facetSortOptions, fieldType } from '@/components/ui/pages/display-settings/filtering/constants';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    selectedField: Yup.object({
        id: Yup.number().required(translations.application!.validations.required)
    })
        .nullable()
        .required(translations.application!.validations.required),
    displayName: Yup.string()
        .required(translations.application!.validations.required)
        .max(64, translations.application!.validations.maxLength.replace('__length__', '64'))
        .matches(/^(?!\s*$).+/, translations.application!.validations.required),
    facetRanges: Yup.string().test(
        'valid-facet-ranges',
        translations.filtering!.facetRangesValidationError,
        (value) => {
            if (!value?.trim()) return true;

            const valuePattern = '(?:\\*|\\d+(?:\\.\\d{1,2})?)';

            const linePattern = new RegExp(
                `^\\[${valuePattern} TO ${valuePattern}\\]=\\S.*$`
            );

            return value
                .split(/\r?\n/)
                .map((line) => line.trim())
                .filter(Boolean)
                .every((line) => linePattern.test(line));
        }
    ),
    facetSliderFormatSelect: Yup.string().nullable().when(['facetWidgetType', 'facetType'], {
        is: (facetWidgetType: string, facetType: string) =>
            facetWidgetType === FieldFacetWidgetType.SLIDER
            && [fieldType.integer, fieldType.float].includes(facetType),
        then: (schema) => schema.required(translations.application!.validations.required),
        otherwise: (schema) => schema.notRequired()
    }),
    facetSliderFormat: Yup.string().nullable().when('facetSliderFormatSelect', {
        is: (facetSliderFormatSelect: string) => facetSliderFormatSelect === facetPresets.custom.key,
        then: (schema) => schema.required(translations.application!.validations.required),
        otherwise: (schema) => schema.notRequired()
    }),
    facetSortSpecifics: Yup.string().nullable().when('facetSort', {
        is: (facetSort: string) => facetSort === facetSortOptions.custom.key,
        then: (schema) => schema.required(translations.application!.validations.required),
        otherwise: (schema) => schema.notRequired()
    })
});
