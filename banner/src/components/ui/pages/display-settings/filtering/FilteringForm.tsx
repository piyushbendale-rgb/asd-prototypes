import delay from 'lodash/delay';
import { Field } from '@/models/Field';
import React, { useState } from 'react';
import FilteringType from '@/enums/filetring-type';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import FieldFacetMultipleChoice from '@/enums/field-facet-multiple-choice';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import FilteringFieldName from '@/components/ui/pages/display-settings/filtering/FilteringFieldName';
import FilterTypeCollapse from '@/components/ui/pages/display-settings/filtering/FilterTypeCollapse';
import { validationSchema } from '@/components/ui/pages/display-settings/filtering/validation-schema';
import FilteringFieldConfigurations from '@/components/ui/pages/display-settings/filtering/FilteringFieldConfigurations';
import { setFilteringActionTypeAction, setFormAction, updateFilteringFieldAction } from '@/store/fields/filtering-action';
import FilteringFieldAdvancedConfigurations from '@/components/ui/pages/display-settings/filtering/FilteringFieldAdvancedConfigurations';
import { facetHierarchyDelimiters, facetLimitOptions, facetMultipleChoices, facetPresets, facetRanges, facetSortOptions, facetWidgetTypes, fieldType } from '@/components/ui/pages/display-settings/filtering/constants';

export type FormData = Omit<Field,
    'id'
    | 'displayed'
    | 'hierarchyDelimiter'
    | 'facetRanges'
    | 'key'
    | 'name'
    | 'faceted'
    | 'type'
    | 'missing'
    | 'feedId'
    | 'variantField'
    | 'facetWidgetType'
    | 'searchable'
    | 'faceted'
    | 'comparable'
    | 'sorted'
    | 'highlighted'
    | 'multiValued'
    | 'multiValuedDelimiter'
    | 'displayInRecs'
    | 'recsFilter'
    | 'sensitive'
> & {
    facetType: string;
    hierarchyDelimiter: typeof facetHierarchyDelimiters[number];
    facetRanges: string;
    facetSliderFormatSelect: string | null;
    facetWidgetType: FieldFacetWidgetType;
    selectedField: { label: string, id: number } | null;
};

const parseFacetRanges = (text: string) => {
    return text.split('\n').map(range => {
        const [value, displayValue] = range.split('=');
        return { value: value.trim(), displayValue: displayValue?.trim() };
    }).filter(range => Boolean(range.value && range.displayValue));
};

const formatFacetRanges = (ranges: Field['facetRanges'] | null) => {
    const rangeList = ranges ?? facetRanges;
    return rangeList.map(({ value, displayValue }) => `${value}=${displayValue}`).join('\n');
};

export const getComputedFieldLabel = ({ variantField, displayName, key }: Field, translations: any) => {
    return `${variantField ? translations.filtering!.prefixVariantFieldLabel : ''}${displayName}${displayName !== key ? ` (${key})` : ''}`;
};

const FilteringForm: React.FC<
    {
        type: FilteringType,
    }
> = (
    {
        type
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { fieldMapByKeyId, currentField, formState, pinnedFilters } = useFields();

        const [isSaving, setIsSaving] = useState(false);
        const [dialogErrors, setDialogErrors] = useState([] as Array<string>);

        const getSliderFormatValues = (values: Field | null) => {
            const facetSliderFormat = values?.facetSliderFormat;
            if (facetSliderFormat) {
                return facetPresets[facetSliderFormat]?.key !== facetSliderFormat ? facetPresets.custom.key : facetSliderFormat;
            }
            return '';
        };

        const handleCloseForm = () => {
            delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
        };

        const orderMaxNumberPinned = pinnedFilters.length > 0 && (pinnedFilters.reduce((prev, current) => (prev.order ?? 0) > (current.order ?? 0) ? prev : current)?.order || 0) + 1;
        // eslint-disable-next-line no-unused-vars
        const handleSubmit = async ({ selectedField, facetType, facetSliderFormatSelect, ...formData }: FormData) => {
            try {
                setIsSaving(true);
                let updatedField;
                const facetRanges = parseFacetRanges(formData.facetRanges);
                if (formState.formType === 'create') {
                    updatedField = {
                        ...fieldMapByKeyId[selectedField?.id ?? 0],
                        ...formData,
                        order: formData.order === 1 ? (pinnedFilters.length > 0 ? orderMaxNumberPinned : 0) : null,
                        facetRanges
                    };
                    appDispatch(setFilteringActionTypeAction({ type: 'CREATE_FILTER_ACTION' }));
                } else if (formState.formType === 'edit') {
                    updatedField = {
                        ...currentField,
                        ...formData,
                        order: formData.order === 1 ? (currentField?.order !== null ? currentField?.order : (pinnedFilters.length > 0 ? orderMaxNumberPinned : 0)) : null,
                        facetRanges
                    };
                    appDispatch(setFilteringActionTypeAction({ type: 'EDIT_FILTER_ACTION' }));
                }
                await appDispatch(updateFilteringFieldAction(updatedField?.id ?? 0, { ...updatedField, faceted: true } as Field));
                handleCloseForm();
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                setDialogErrors(errorStringSet);
            } finally {
                setIsSaving(false);
            }
        };

        let initialValues: FormData = {
            facetSort: facetSortOptions[''].key,
            facetLimit: null,
            facetMultipleChoice: FieldFacetMultipleChoice.MULTIPLE_UNION,
            facetWidgetType: FieldFacetWidgetType.LIST,
            order: type === FilteringType.PINNED ? 1 : -1,
            facetType: '',
            facetSortSpecifics: null,
            hierarchyDelimiter: facetHierarchyDelimiters[0],
            facetSliderFormat: null,
            facetRanges: formatFacetRanges([]),
            facetCollapsed: false,
            facetSliderFormatSelect: null,
            displayName: '',
            selectedField: null
        };

        if (formState.formType === 'edit' && currentField) {
            initialValues = {
                facetSort: facetSortOptions[currentField.facetSort]?.key ?? facetSortOptions[''].key,
                facetLimit: currentField.facetLimit && facetLimitOptions[currentField.facetLimit] ? currentField.facetLimit : null,
                facetMultipleChoice: facetMultipleChoices[currentField.facetMultipleChoice as string] ? currentField.facetMultipleChoice : FieldFacetMultipleChoice.MULTIPLE_UNION,
                facetWidgetType: currentField.facetWidgetType && facetWidgetTypes[currentField.facetWidgetType] ? currentField.facetWidgetType : FieldFacetWidgetType.LIST,
                order: currentField.order !== null ? 1 : -1,
                facetType: currentField.type ?? '',
                facetSortSpecifics: currentField.facetSortSpecifics ?? null,
                hierarchyDelimiter: facetHierarchyDelimiters.includes(currentField.hierarchyDelimiter) ? currentField.hierarchyDelimiter : facetHierarchyDelimiters[0],
                facetSliderFormat: currentField.facetSliderFormat ?? null,
                facetRanges: formatFacetRanges(currentField.facetRanges) ?? '',
                facetCollapsed: currentField.facetCollapsed ?? false,
                facetSliderFormatSelect: getSliderFormatValues(currentField) ?? null,
                displayName: currentField.displayName ?? '',
                selectedField: {
                    label: getComputedFieldLabel(currentField, translations),
                    id: currentField?.id ?? 0
                }
            };
        }

        return (
            <DialogForm
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations)}
                onSubmit={handleSubmit}
                formEdited={(isChangeTracked) => {
                    setDialogErrors([]);
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
                DiscardConfirmationConfirmAction={handleCloseForm}
                DiscardConfirmationText={translations.filtering!.discardChangesDialogConfirmationText}
                DiscardConfirmationTitle={translations.filtering!.discardChangesDialogTitle}
                DiscardConfirmationAgreeText={translations.filtering!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.filtering!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, touched, values, setFieldTouched, setFieldValue }) => {
                    const fieldOfTypeIntFloat = [fieldType.integer, fieldType.float].includes(values.facetType);
                    const facetWidgetTypeOptions = Object.keys(facetWidgetTypes).filter(key =>
                        fieldOfTypeIntFloat
                            ? key !== FieldFacetWidgetType.HIERARCHY
                            : key !== FieldFacetWidgetType.SLIDER
                    );
                    if (!facetWidgetTypeOptions.includes(values.facetWidgetType)) {
                        setFieldValue('facetWidgetType', facetWidgetTypeOptions[0]);
                    };

                    return (
                        <>
                            {/* Dialog Body */}
                            <Box data-dialog="body">
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <FormDescriptionBlock
                                    title={translations.filtering!.createFormInfoTitle}
                                    subTitle={translations.filtering!.createFormInfoSubTitle}
                                    exampleText={translations.filtering!.createFormExampleLabel}
                                    content={translations.filtering!.createFormExampleContent}
                                />
                                <Box sx={{ p: '24px 24px 0 24px' }}>
                                    <FilteringFieldName
                                        type={type}
                                        errors={errors}
                                        touched={touched}
                                        setFieldTouched={setFieldTouched}
                                        setFieldValue={setFieldValue}
                                        values={values}
                                    />
                                    <FilteringFieldConfigurations
                                        facetWidgetTypeOptions={facetWidgetTypeOptions}
                                        errors={errors}
                                        touched={touched}
                                        setFieldValue={setFieldValue}
                                        values={values}
                                    />
                                    <FilterTypeCollapse
                                        errors={errors}
                                        touched={touched}
                                        setFieldValue={setFieldValue}
                                        values={values}
                                    />
                                    {/*Advanced components*/}
                                    <FilteringFieldAdvancedConfigurations
                                        errors={errors}
                                        touched={touched}
                                        setFieldValue={setFieldValue}
                                        setFieldTouched={setFieldTouched}
                                        values={values}
                                        fieldOfTypeIntFloat={fieldOfTypeIntFloat}
                                    />
                                </Box>
                            </Box>
                            {/* Dialog Action */}
                            <Box data-dialog="action">
                                <Button
                                    disabled={isSaving}
                                    variant="outlined"
                                    onClick={() => {
                                        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                    }}
                                    data-automationtestid="form-discardbutton"
                                >
                                    {translations.filtering!.createFormDiscardChangesButtonLabel}
                                </Button>
                                <SubmitButton
                                    isSaving={isSaving}
                                    data-automationtestid='form-savebutton'
                                >
                                    <Box>
                                        {
                                            formState.formType === 'create' ?
                                                translations.filtering!.createFormCreateFilterButtonLabel
                                                : translations.filtering!.createFormSaveFilterButtonLabel
                                        }
                                    </Box>
                                </SubmitButton>
                            </Box>
                        </>
                    );
                }}
            </DialogForm>
        );
    };

export default FilteringForm;
