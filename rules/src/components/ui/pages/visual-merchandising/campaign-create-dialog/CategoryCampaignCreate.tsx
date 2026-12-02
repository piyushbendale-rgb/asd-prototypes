import * as React from 'react';
import { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { sortFieldStatsValues } from '@/store/campaign-editor/helper-action';
import { useAppDispatch, useTranslation, useFields } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikHelpers, FormikErrors, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignCreateForm.style';
import { DialogContainerBox, InlineTextBox, Wrapper, NoOption, And } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CategoryCampaignCreate.style';

const CategoryCampaignCreate: React.FC<
    {
        setFieldValue: FormikHelpers<CampaignContextSelectFormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<CampaignContextSelectFormData>['setFieldTouched'],
        setErrors: FormikHelpers<CampaignContextSelectFormData>['setErrors'],
        setTouched: FormikHelpers<CampaignContextSelectFormData>['setTouched'],
        errors: FormikErrors<CampaignContextSelectFormData>;
        touched: FormikTouched<CampaignContextSelectFormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        setFieldTouched,
        setErrors,
        setTouched,
        touched,
        errors,
        values
    }
) => {

        const [isClicked, setIsClicked] = useState(0); // Allow auto scrolling state
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const { fields, fieldMapByKeyId } = useFields();
        const filteredFields = fields.filter((fieldId: number) =>
            fieldMapByKeyId[fieldId].searchable
            || fieldMapByKeyId[fieldId].displayed
            || fieldMapByKeyId[fieldId].faceted
            || fieldMapByKeyId[fieldId].comparable
            || fieldMapByKeyId[fieldId].sorted
            || fieldMapByKeyId[fieldId].highlighted
        ).sort((a, b) => fieldMapByKeyId[a].name.localeCompare(fieldMapByKeyId[b].name));

        //TODO: To check sorted fields will appear only for admin users
        const { fieldStats } = useFields();
        const onChangeHandler = (index: number, field: string, value: string) => {
            const newItems = [...values.triggers.filters];
            newItems[index] = { field: field, value: value };
            setFieldValue('triggers.filters', newItems);
        };

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const onRemoveFilter = (index: number) => {
            setFieldValue('triggers.filters', values.triggers.filters.filter((_: { field: string, value: string }, i: number) => i !== index));
            setTouched({ ...touched, triggers: { ...touched.triggers, filters: [] } });
            setErrors({ ...errors, triggers: { ...errors.triggers, filters: errors.triggers?.filters } });
        };

        return (
            <DialogContainerBox>
                {/* Dialog Body */}
                <Box>
                    <Typography data-automationtestid='form-body-title'>
                        {translations.campaignCreate!.categoryFormTitle}
                    </Typography>
                    <Box mt={2}>
                        {
                            React.Children.toArray(values.triggers.filters.map(({ field, value }: { field: string, value: string }, index: number) => {
                                return (
                                    <>
                                        {
                                            index > 0
                                            && <And>
                                                {translations.campaignEditor!.createFormAndText}
                                            </And>
                                        }
                                        <Box sx={{ display: 'flex', gap: '20px' }}>
                                            <FormControl>
                                                <label htmlFor={`triggers.filters[${index}].field`}>
                                                    {translations.campaignCreate!.categoryFormFieldLabel}
                                                </label>
                                                <Autocomplete
                                                    size='small'
                                                    fullWidth
                                                    id={`triggers.filters[${index}].field`}
                                                    value={field === '' ? null : { label: field, id: field }}
                                                    options={filteredFields.map((fieldId) => ({
                                                        label: fieldMapByKeyId[fieldId].name,
                                                        id: fieldMapByKeyId[fieldId].name,
                                                    }))}
                                                    onChange={(_, fieldValue) => {
                                                        const selectedField = fieldValue as { label: string; id: string };
                                                        onChangeHandler(index, selectedField?.id ?? '', '');
                                                        if (fieldValue) { getFieldStats(selectedField.id); }
                                                        setFieldTouched(`triggers.filters[${index}]`, false);
                                                    }}
                                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            fullWidth
                                                            variant="outlined"
                                                            placeholder={translations.campaignCreate!.categoryFormFieldPlaceholder}
                                                            error={Boolean(errors.triggers?.filters?.[index] ? (errors.triggers?.filters?.[index] as { field: string, value: string }).field : false) && Boolean(touched.triggers?.filters?.[index]?.field)}
                                                            helperText={<ErrorMessage name={`triggers.filters[${index}].field`} />}
                                                        />
                                                    )}
                                                />
                                            </FormControl>
                                            <FormControl>
                                                <InlineTextBox>
                                                    <Typography>
                                                        {translations.campaignCreate!.categoryFormValueLabel}
                                                    </Typography>
                                                    <Wrapper>
                                                        {
                                                            !field || fieldStats?.[field]?.length === 0
                                                                ? <NoOption>{translations.campaignCreate!.categoryFormNoOptionsText}</NoOption>
                                                                : <Autocomplete
                                                                    size='small'
                                                                    id={`triggers.filters[${index}].value`}
                                                                    fullWidth
                                                                    options={fieldStats[field]?.slice().sort((a, b) => sortFieldStatsValues(a.value, b.value)).map((fieldValues) => ({
                                                                        label: fieldValues.value,
                                                                        id: fieldValues.value,
                                                                    })) ?? []}
                                                                    isLoading={!fieldStats[field]}
                                                                    value={value === '' ? null : { label: value, id: value }}
                                                                    disabled={fieldStats?.[field]?.length === 0 || false}
                                                                    onChange={(_, fieldValue: any) => {
                                                                        const selectedFieldValue = fieldValue as { label: string; id: string };
                                                                        onChangeHandler(index, field, selectedFieldValue?.id ?? '');
                                                                        if (!fieldValue) {
                                                                            setFieldTouched(`triggers.filters[${index}].value`);
                                                                        }
                                                                    }}
                                                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                                                    renderInput={(params) => (
                                                                        <TextField
                                                                            {...params}
                                                                            fullWidth
                                                                            variant="outlined"
                                                                            placeholder={translations.campaignCreate!.categoryFormValuePlaceholder}
                                                                            onKeyDown={() => setFieldTouched(`triggers.filters[${index}].value`)}
                                                                            error={Boolean(errors.triggers?.filters?.[index] ? (errors.triggers?.filters?.[index] as { field: string, value: string }).value : false) && Boolean(touched.triggers?.filters?.[index]?.value)}
                                                                            helperText={<ErrorMessage name={`triggers.filters[${index}].value`} />}
                                                                        />
                                                                    )}
                                                                />
                                                        }
                                                        {
                                                            index > 0
                                                            && (
                                                                <IconButton
                                                                    tooltip={translations.backgroundConfigurations!.removeFormFieldTooltipText}
                                                                    icon='RemoveCircleOutline'
                                                                    onClick={() => {
                                                                        onRemoveFilter(index);
                                                                    }}
                                                                />
                                                            )
                                                        }
                                                    </Wrapper>
                                                </InlineTextBox>
                                            </FormControl>
                                        </Box>
                                    </>
                                );
                            }))
                        }
                        {/* Ref to scroll bottom */}
                        <ScrollToPosition shouldTrigger={isClicked} />
                    </Box>
                </Box>
                {/* Dialog add new field button */}
                <Box>
                    <Button
                        variant="text"
                        color="primary"
                        startIcon={<Icons.Add />}
                        onClick={() => {
                            setFieldValue('triggers.filters', [...values.triggers.filters, { field: '', value: '' }]);
                            setIsClicked((prev) => prev + 1);
                        }}
                        data-automationtestid='form-field-add-button'
                    >
                        {translations.campaignCreate!.categoryAddNewFilterButton}
                    </Button>
                </Box>
            </DialogContainerBox>
        );
    };

export default CategoryCampaignCreate;
