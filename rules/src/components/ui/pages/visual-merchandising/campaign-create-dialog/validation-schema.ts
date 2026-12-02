import * as Yup from 'yup';
import { FieldStats } from '@/models/FieldStats';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';

export const validationSchema = (formType: string, translations: any, fieldStats: { [field: string]: FieldStats['uniqueValues'] },) =>
    Yup.object<CampaignContextSelectFormData>().shape({
        triggerType: Yup.string().required(translations.application!.validations.noOptionSelected),
        triggers: Yup.object().shape({
            queries: Yup.array()
                .of(Yup.object().shape({
                    value: Yup.string()
                        .test('no-trailing-space', translations.application!.validations.noTrailingSpace, value => {
                            return value === value?.trimEnd();
                        })
                        .matches(/^[^,]*$/, translations.application!.validations.noCommas)
                        .required(translations.application!.validations.required),
                    type: Yup.string().required(translations.application!.validations.required)
                }))
                .when('$triggerType', {
                    is: (val: CampaignTriggerType) => formType === 'search' && val === CampaignTriggerType.SEARCH,
                    then: (s) => s.required(),
                    otherwise: (s) => s.notRequired()
                }),
            tags: Yup.array()
                .of(Yup.object().shape({
                    tag: Yup.string().required(translations.application!.validations.required)
                }))
                .when('$triggerType', {
                    is: (val: CampaignTriggerType) => formType === 'segment' && val === CampaignTriggerType.TAG,
                    then: (s) => s.required(),
                    otherwise: (s) => s.notRequired()
                }),
            filters: Yup.array().of(
                Yup.object().shape({
                    field: Yup.string().required(translations.application!.validations.required),
                    value: Yup.string().when('field', (field: any, schema) => {
                        const hasSalukiField =
                            field &&
                            fieldStats?.[field] &&
                            fieldStats[field].length > 0;

                        return hasSalukiField
                            ? schema.required(translations.application!.validations.required)
                            : schema.notRequired();
                    }),
                })
            ),
            locations: Yup.array()
                .of(Yup.object().shape({
                    id: Yup.number().required(translations.application!.validations.required),
                    subdivision: Yup.string().required(translations.application!.validations.required),
                    country: Yup.string().required(translations.application!.validations.required),
                }))
                .when('$triggerType', {
                    is: (val: CampaignTriggerType) => formType === 'location' && val === CampaignTriggerType.LOCATION,
                    then: (s) => s.notRequired(), //currently in SMC, user is allowed to proceed without selecting any card location
                    // then: (s) => s.required().min(1, translations.application!.validations.noOptionSelected),
                    otherwise: (s) => s.notRequired()
                })
        })
    });
