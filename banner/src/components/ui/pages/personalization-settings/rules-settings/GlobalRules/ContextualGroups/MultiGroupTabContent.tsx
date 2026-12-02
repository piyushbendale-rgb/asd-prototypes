import React from 'react';
import { useFields, useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikTouched, useFormikContext } from 'formik';
import { BasicContextGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/ContextualGroupsForm';
import { Container, FormControl } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/MultiGroupTabContent.style';

const MultiGroupTabContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();
    const fieldValue = (values as BasicContextGroupRule).field || null;
    const fieldTouched = (touched as FormikTouched<BasicContextGroupRule>)?.field || false;
    const fieldError = (errors as FormikErrors<BasicContextGroupRule>)?.field || null;
    const { fields, fieldMapByKeyName, fieldMapByKeyId } = useFields();
    const allowedFields = fields.filter((id) => {
        const f = fieldMapByKeyId[id];
        return f.searchable ||
            f.displayed ||
            f.faceted ||
            f.comparable ||
            f.sorted ||
            f.highlighted;
    });

    const setRuleName = (field: string) => {
        if (!touched.name) {
            const name = field
                ? (
                    fieldMapByKeyId[fieldMapByKeyName[field]].displayName
                ).slice(0, 49)
                : '';
            setFieldValue('name', name);
        }
    };

    return (
        <Container>
            <Typography>{translations.personalizationSettings!.globalRulesContextualGroupsMultiGroupSubtitle}</Typography>
            <Box>
                <FormControl>
                    <label htmlFor="ruleName">
                        {translations.personalizationSettings!.globalRulesContextualGroupsFormRuleNameLabel}
                    </label>
                    <TextField
                        id="ruleName"
                        name="ruleName"
                        size="small"
                        value={values.name}
                        onChange={async (event: any) => {
                            const name = event.target.value;
                            await setFieldValue('name', name);
                        }}
                        onBlur={(event) => {
                            const name = event.target.value;
                            setFieldValue('name', name.trim());
                        }}
                        onKeyDown={() => setFieldTouched('name')}
                        placeholder={translations.personalizationSettings!.globalRulesContextualGroupsFormRuleNamePlaceholder}
                        fullWidth
                        variant="outlined"
                        error={
                            !!(errors.name && touched.name) ||
                            false
                        }
                        helperText={<><ErrorMessage name="name" /></>}
                        data-automationtestid='form-name-textfield'
                    />
                </FormControl>
            </Box>
            <Box>
                <FormControl>
                    <label htmlFor="field">
                        {translations.personalizationSettings!.globalRulesContextualGroupsFormMultiGroupFieldLabel}
                    </label>
                    <Autocomplete
                        fullWidth
                        options={allowedFields.map((field) => ({
                            label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                            id: fieldMapByKeyId[field].name ?? '',
                        }))}
                        isOptionEqualToValue={(option, value: unknown) => option.id === (value as string)}
                        value={fieldValue}
                        onChange={async (_, value) => {
                            const fieldValue = value as { label: string; id: string };
                            setFieldValue('field', fieldValue?.id ?? '');
                            setRuleName(fieldValue?.id ?? '');
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                size='small'
                                name="field"
                                variant='outlined'
                                value={fieldValue}
                                error={!!(fieldTouched && fieldError)}
                                placeholder={translations.personalizationSettings!.globalRulesContextualGroupsFormMultiGroupFieldPlaceholder}
                                helperText={<ErrorMessage name="field" />}
                            />
                        )}
                    />
                </FormControl>
            </Box>
        </Container>
    );
};

export default MultiGroupTabContent;
