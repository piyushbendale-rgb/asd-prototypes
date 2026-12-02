import * as Yup from 'yup';
import { FieldStats } from '@/models/FieldStats';
import { Translations } from '@/store/translations/translation-types';
import { ContextState } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';

export const validationSchema = (
    translations: Partial<Translations>,
    fieldStats: { [field: string]: FieldStats['uniqueValues'] },
    dynamicKey: 'query' | 'value',
    dialogState: ContextState
) =>
    Yup.object().shape({
        tags: Yup.array().when([], {
            is: () => dialogState.openTagDialog,
            then: () =>
                Yup.array().of(
                    Yup.object().shape({
                        tag: Yup.string()
                            .required(translations.application!.validations.required)
                            .matches(/^(?!\s*$).+/, translations.application!.validations.required),
                    })
                ),
            otherwise: () => Yup.array().notRequired(),
        }),
        filters: Yup.array().of(
            Yup.object().shape({
                field: Yup.string().required(translations.application!.validations.required),
                value: Yup.string().when('field', (field: any, schema) => {
                    const hasSalukiField =
                        field
                        && fieldStats?.[field]
                        && fieldStats[field].length > 0;

                    return hasSalukiField
                        ? schema.required(translations.application!.validations.required)
                        : schema.notRequired();
                }),
            }).test(
                'field-has-values',
                translations.application!.validations.required,
                function (filters) {
                    const { field } = filters;
                    const fieldValue = field && fieldStats?.[field];

                    if (!fieldValue) return true;

                    if (fieldValue.length === 0) {
                        return this.createError({
                            path: `${this.path}.value`,
                            message: translations.application!.validations.required,
                        });
                    }
                    return true;
                }
            )
        ),
        queries: Yup.array()
            .of(
                Yup.object().shape({
                    type: Yup.string(),
                    [dynamicKey]: Yup.string()
                        .matches(/^[^,]*$/, translations.application!.validations.noCommas)
                })
            )
            .test('valid-query', translations.application!.validations.invalidDate, function (queries) {
                const { filters } = this.parent;
                const fieldValue = queries?.[0]?.[dynamicKey]?.trim();
                // Only validate if either of dialog is open
                if (dialogState.openSearchQueryDialog || dialogState.openFindProductsDialog) {
                    if (filters.length === 0 && !fieldValue) {
                        return this.createError({
                            path: `queries[0].${dynamicKey}`,
                            message: translations.application!.validations.required,
                        });
                    }
                }
                return true;
            })
    });
