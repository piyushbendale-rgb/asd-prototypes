import { MenuItem, Typography } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import React, { useEffect, useRef, useState } from 'react';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { ErrorMessage, FormikErrors, FormikHandlers, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ToolbarContent.style';
import { FormData, FormDataTrigger } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import { AddFilterBox, NewFieldBox, DialogContainerBox, Wrapper, TypoAnd, IconButton, NoDataContainer, Skeleton, And, ConflictMessage, ConflictWarningMessage } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/SearchForm.style';

const ContextSearchQueryForm: React.FC<
    {
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        resetForm: FormikHelpers<FormData>['resetForm'];
        setErrors: FormikHelpers<FormData>['setErrors'];
        setTouched: FormikHelpers<FormData>['setTouched'];
        handleChange: FormikHandlers['handleChange'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        currentTriggersIndex: number;
        isSaving: boolean;
        handleDialogClose: () => void;
    }
> = (
    {
        errors,
        values,
        touched,
        isSaving,
        setErrors,
        resetForm,
        setTouched,
        handleChange,
        setFieldValue,
        setFieldTouched,
        handleDialogClose,
        currentTriggersIndex
    }
) => {
        const { translations } = useTranslation();
        const [isClicked, setIsClicked] = useState(false);
        const [showSearchQuery, setShowSearchQuery] = useState(false);
        const { parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { fields, fieldMapByKeyId, fieldStats } = useFields();
        const appDispatch = useAppDispatch();

        const currentTrigger = parentCampaignEditorState?.triggers[currentTriggersIndex]?.data;

        const handleClose = () => {
            resetForm();
            handleDialogClose();
        };

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const onRemoveFilter = (index: number) => {
            setFieldValue('filters', values.filters.filter((_: { field: string, value: string }, i: number) => i !== index));
            setTouched({ ...touched, filters: [] });
            setErrors({ ...errors, filters: errors?.filters });
        };

        const onRemoveQuery = () => {
            setFieldValue('queries', [{ value: '', type: values?.queries?.[0]?.type }]);
            setTouched({ ...touched, queries: [] });
            setErrors({ ...errors, queries: errors?.queries });
            setShowSearchQuery(false);
        };

        // Count total number of filters across all triggers
        const filtersCount = parentCampaignEditorState?.triggers?.flatMap(
            (trigger: { data: { filters: any[] } }) => trigger?.data?.filters || []
        )?.length ?? 0;

        // Collect non-empty queries from all triggers
        const nonEmptyQueries = parentCampaignEditorState?.triggers?.flatMap(trigger =>
            trigger?.data?.queries?.filter((q: { value: string }) => q.value !== '')?.map(q => q.value) || []
        ) ?? [];

        // We need to determine if this is not the only page with trigger as that will not show any error message
        let futurePageCount = parentCampaignEditorState?.triggers.length;
        if (currentTriggersIndex === -1) futurePageCount++;

        const endOfFieldsRef = useRef<HTMLDivElement>(null);
        useEffect(() => {
            endOfFieldsRef?.current?.scrollIntoView({ behavior: 'smooth' });
        }, [isClicked]);

        return (
            <>
                <DialogContainerBox>
                    <Box>
                        <FormControl>
                            <label htmlFor="name">{translations.campaignEditor!.contextSearchFormQueryLabel}</label>
                        </FormControl>
                        {
                            showSearchQuery
                                || values?.queries?.[0]?.value.length > 0
                                || Boolean((touched?.queries as FormikTouched<FormDataTrigger['queries']>)?.[0]?.value)
                                ?
                                <>
                                    <Wrapper>
                                        <FormControl>
                                            <label>{translations.campaignEditor!.contextSearchFormQueryIsLabel}</label>
                                            <StandardSelect
                                                variant="outlined"
                                                size="small"
                                                id="queries[0].type"
                                                name="queries[0].type"
                                                // Disable selecting type if other triggers have queries
                                                disabled={
                                                    parentCampaignEditorState?.triggers?.filter(
                                                        (trigger, index) =>
                                                            index !== currentTriggersIndex && trigger?.data?.queries?.length > 0
                                                    ).length > 0
                                                }
                                                onChange={handleChange}
                                                value={values?.queries?.[0]?.type}
                                            >
                                                <MenuItem value="exact">{translations.campaignEditor!.contextSearchFormQueryExactPlaceholder}</MenuItem>
                                                <MenuItem value="contains">{translations.campaignEditor!.contextSearchFormQueryContainsPlaceholder}</MenuItem>
                                            </StandardSelect>
                                        </FormControl>
                                        <FormControl>
                                            <label>{translations.campaignEditor!.contextSearchFormQueryTermLabel}</label>
                                            <TextField
                                                type="text"
                                                size="small"
                                                variant="outlined"
                                                name={'queries[0].value'}
                                                value={values?.queries?.[0]?.value || ''}
                                                onKeyDown={() => setFieldTouched('queries[0].value', true)}
                                                placeholder={translations.campaignEditor!.contextSearchFormQueryTermPlaceholder}
                                                helperText={<ErrorMessage name={'queries[0].value'} />}
                                                error={Boolean((errors?.queries as FormikTouched<FormDataTrigger['queries']>)?.[0]?.value) && Boolean((touched?.queries as FormikTouched<FormDataTrigger['queries']>)?.[0]?.value)}
                                                onChange={handleChange}

                                            />
                                        </FormControl>
                                        {/* If the only page then we cant remove query */}
                                        {
                                            <>
                                                <IconButton
                                                    onClick={() => onRemoveQuery()}
                                                    icon='RemoveCircleOutline'
                                                />
                                                <Box ref={endOfFieldsRef}></Box>
                                            </>
                                        }
                                    </Wrapper>
                                    {/*  Determine if query note should be triggered
                                    Only show this if there's at least one non-empty query and we're adding a new page */}
                                    {
                                        nonEmptyQueries.length >= 1 && currentTriggersIndex === -1
                                        && <ConflictMessage>
                                            {translations.campaignEditor!.contextFormQueryTypeConflict}
                                        </ConflictMessage>
                                    }
                                </>
                                :
                                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <NoData text={translations.campaignEditor!.contextSearchFormQueryNoData} />
                                    <AddFilterBox>
                                        <Button variant="text"
                                            color="primary"
                                            startIcon={<Icons.Add />}
                                            onClick={() => setShowSearchQuery(true)}>
                                            {translations.campaignEditor!.createFormSearchQueryText}
                                        </Button>
                                    </AddFilterBox>
                                </Box>
                        }
                        <And>
                            {translations.campaignEditor!.createFormAndText}
                        </And>
                        <FormControl>
                            <label>{translations.campaignEditor!.contextSearchFormQueryFilterLabel}</label>

                            {
                                values.filters.length === 0
                                && <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <NoData text={translations.campaignEditor!.contextSearchFormQueryFilterNoData} />
                                </Box>
                            }

                            {
                                values.filters?.map((filter: { value: any; field: string; }, index: number) => {
                                    const filterValues = filter.value ? { label: filter.value, id: filter.value } : null;

                                    return (
                                        <React.Fragment key={index}>
                                            {
                                                index > 0
                                                && (
                                                    <TypoAnd>
                                                        {translations.campaignEditor!.createFormAndText}
                                                    </TypoAnd>
                                                )
                                            }
                                            <NewFieldBox >
                                                <FormControl>
                                                    <label htmlFor={`filters[${index}].field`}>
                                                        {translations.campaignEditor!.contextSearchFormFilterLabel}
                                                    </label>
                                                    <Autocomplete
                                                        fullWidth
                                                        size="small"
                                                        value={filter.field ? { label: filter.field, id: filter.field } : null}
                                                        options={fields.map((field) => ({
                                                            label: `${fieldMapByKeyId[field].name}`,
                                                            id: fieldMapByKeyId[field].name ?? '',
                                                        }))}
                                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                                        onChange={async (_, fieldValue) => {
                                                            const selectedField = fieldValue as { label: string; id: string; };
                                                            if (fieldValue) await getFieldStats(selectedField.id);
                                                            await setFieldValue(`filters[${index}].field`, selectedField?.label ?? null);
                                                            await setFieldValue(`filters[${index}].value`, null);
                                                            await setFieldTouched(`filters[${index}].value`, false);
                                                        }}
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                fullWidth
                                                                variant="outlined"
                                                                placeholder={translations.campaignEditor!.contextSearchFormFilterPlaceholder}
                                                                error={Boolean(errors?.filters?.[index] ? (errors?.filters?.[index] as { field: string, value: string }).field : false) && Boolean(touched?.filters?.[index]?.field)}
                                                                onKeyDown={() => setFieldTouched(`filters[${index}].field`)}
                                                                helperText={
                                                                    <ErrorMessage
                                                                        name={`filters[${index}].field`}
                                                                    />
                                                                }
                                                            />
                                                        )}
                                                    />
                                                </FormControl>
                                                <FormControl>
                                                    <label htmlFor={`filters[${index}].value`}>
                                                        {translations.campaignEditor!.contextSearchFormFilterValueLabel}
                                                    </label>
                                                    {
                                                        fieldStats[filter.field]?.length === 0 || !filter.field
                                                            ? <NoDataContainer isError={Boolean((errors?.filters?.[index] as { field: string, value: string })?.value) && Boolean(touched?.filters?.[index]?.value)}>
                                                                <NoData text={translations.campaignEditor!.boostAddBoostsSubSortDialogNoResults} />
                                                                <Typography>
                                                                    {touched?.filters?.[index]?.value && (errors?.filters?.[index] as { field: string, value: string })?.value}
                                                                </Typography>
                                                            </NoDataContainer>
                                                            : !fieldStats[filter.field]
                                                                ? <Skeleton variant="rectangular" />
                                                                : <Autocomplete
                                                                    id={`filters[${index}].value`}
                                                                    fullWidth
                                                                    size="small"
                                                                    options={
                                                                        fieldStats[filter.field]?.map((fieldValues) => ({
                                                                            label: fieldValues.value,
                                                                            id: fieldValues.value
                                                                        })) ?? []
                                                                    }
                                                                    isLoading={!fieldStats[filter.field]}
                                                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                                                    value={filterValues}
                                                                    disabled={fieldStats[filter.field]?.length > 0 ? false : true}
                                                                    onChange={(_, fieldValue) => {
                                                                        if (fieldValue && typeof fieldValue === 'object' && 'label' in fieldValue) {
                                                                            setFieldValue(`filters[${index}].value`, fieldValue.label || null);
                                                                        } else {
                                                                            setFieldValue(`filters[${index}].value`, null);
                                                                        }
                                                                    }}
                                                                    renderInput={(params) => (
                                                                        <TextField
                                                                            {...params}
                                                                            fullWidth
                                                                            variant="outlined"
                                                                            placeholder={translations.campaignEditor!.contextSearchFormFilterValuePlaceholder}
                                                                            onKeyDown={() => setFieldTouched(`filters[${index}].value`)}
                                                                            error={Boolean(errors?.filters?.[index] ? (errors?.filters?.[index] as { field: string, value: string }).value : false) && Boolean(touched?.filters?.[index]?.value)}
                                                                            helperText={
                                                                                <ErrorMessage
                                                                                    name={`filters[${index}].value`}
                                                                                />
                                                                            }
                                                                        />
                                                                    )}
                                                                />
                                                    }
                                                </FormControl>
                                                <IconButton
                                                    icon='RemoveCircleOutline'
                                                    onClick={() => onRemoveFilter(index)} />
                                                <Box ref={endOfFieldsRef}></Box>
                                            </NewFieldBox>
                                        </React.Fragment>
                                    );
                                })
                            }
                        </FormControl>
                        <AddFilterBox>
                            <Button
                                variant="text"
                                color="primary"
                                startIcon={<Icons.Add />}
                                onClick={() => {
                                    setIsClicked((prev) => !prev);
                                    setFieldValue('filters', [
                                        ...(values?.filters || []),
                                        { field: '', value: '' }
                                    ]);
                                }}
                                data-automationtestid="form-field-add-button"
                            >
                                {translations.campaignEditor!.contextSearchAddAFilterButtonLabel}
                            </Button>
                        </AddFilterBox>
                        {
                            (
                                // Case 1: Only one page exists, and we're adding a new page (index -1),
                                // and we have minimum 1 filter present
                                parentCampaignEditorState.addedProducts.length > 0
                                && parentCampaignEditorState?.triggers.length === 1
                                && futurePageCount > 1
                                && filtersCount > 0
                                && values?.queries[0]?.type === 'exact'
                            ) && <ConflictWarningMessage>
                                {translations.campaignEditor!.contextFormFilterAndQueryConflict}
                            </ConflictWarningMessage>
                        }
                        {
                            (
                                // Case 2: Multiple pages exist, and none of them have filters — show warning
                                parentCampaignEditorState.addedProducts.length > 0
                                && parentCampaignEditorState?.triggers.length >= 1
                                && futurePageCount > 1
                                && filtersCount === 0
                                && values?.queries[0]?.type === 'exact'
                            ) && <ConflictWarningMessage>
                                {translations.campaignEditor!.contextFormFilterConflict}
                            </ConflictWarningMessage>
                        }
                    </Box>
                </DialogContainerBox>
                <Box data-dialog="action">
                    <Button
                        disabled={isSaving}
                        variant="outlined"
                        onClick={handleClose}
                        data-automationtestid="form-discardbutton"
                    >
                        {translations.campaignEditor!.contextSearchDiscardButtonLabel}
                    </Button>
                    <SubmitButton
                        isSaving={isSaving}
                        disabled={
                            values.filters?.length === 0
                            && values.queries[0].value.length === 0
                        }
                        data-automationtestid="form-savebutton"
                    >
                        {(currentTrigger?.filters?.length === 0 && currentTrigger?.queries?.length === 0) || !currentTrigger?.filters
                            ? translations.campaignEditor!.contextSearchContinueButtonLabel
                            : translations.campaignEditor!.contextSearchContinueSaveButtonLabel}
                    </SubmitButton>
                </Box>
            </>
        );
    };

export default ContextSearchQueryForm;
