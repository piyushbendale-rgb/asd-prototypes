import { MenuItem } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { ErrorMessage, FormikErrors, FormikHandlers, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ToolbarContent.style';
import { FormData, FormDataContext } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import { AddFilterBox, DialogContainerBox, IconButton, NewFieldBox, TypoAnd, Wrapper, NoDataContainer, Skeleton, And } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/FindProductsForm.style';

const FindProductsForm: React.FC<
    {
        isSaving: boolean;
        values: FormikValues;
        handleDialogClose: () => void;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        handleChange: FormikHandlers['handleChange'];
        resetForm: FormikHelpers<FormData>['resetForm'];
        setErrors: FormikHelpers<FormData>['setErrors'];
        setTouched: FormikHelpers<FormData>['setTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        currentTriggersIndex: number;
    }
> = (
    {
        values,
        errors,
        touched,
        isSaving,
        resetForm,
        setErrors,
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
        const { fields, fieldMapByKeyId, fieldStats } = useFields();
        const { parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);

        const appDispatch = useAppDispatch();

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const firstQuery = values?.queries?.[0];
        const onRemoveFilter = (index: number) => {
            setFieldValue('filters', values.filters.filter((_: { field: string, value: string }, i: number) => i !== index));
            setTouched({ ...touched, filters: [] });
            setErrors({ ...errors, filters: errors?.filters });
        };

        const onRemoveQuery = () => {
            setFieldValue('queries', [{ query: '', type: '' }]);
            setTouched({ ...touched, queries: [] });
            setErrors({ ...errors, queries: errors?.queries });
            setShowSearchQuery(false);
        };

        const handleClose = () => {
            resetForm();
            handleDialogClose();
        };

        const endOfFieldsRef = useRef<HTMLDivElement>(null);
        useEffect(() => {
            endOfFieldsRef?.current?.scrollIntoView({ behavior: 'smooth' });
        }, [isClicked]);

        const currentContext = parentCampaignEditorState?.contexts[currentTriggersIndex]?.data;

        return (
            <>
                <DialogContainerBox>
                    <Box>
                        <FormControl>
                            <label htmlFor="name">{translations.campaignEditor!.contextSearchFormQueryLabel}</label>
                        </FormControl>
                        {
                            showSearchQuery
                                || (
                                    firstQuery?.query.length > 0
                                    || Boolean((touched?.queries as FormikTouched<FormDataContext['queries']>)?.[0]?.query
                                    )
                                ) ?
                                <Wrapper>
                                    <FormControl>
                                        <label>{translations.campaignEditor!.contextSearchFormQueryIsLabel}</label>
                                        <StandardSelect
                                            variant="outlined"
                                            size="small"
                                            id="queries[0].type"
                                            name="queries[0].type"
                                            disabled={true}
                                            onChange={(e) => setFieldValue('queries[0].type', e.target.value)}
                                            value={'exact'}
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
                                            name={'queries[0].query'}
                                            value={firstQuery?.query || ''}
                                            onKeyDown={() => setFieldTouched('queries[0].query', true)}
                                            placeholder={translations.campaignEditor!.contextSearchFormQueryTermPlaceholder}
                                            helperText={<ErrorMessage name={'queries[0].query'} />}
                                            error={Boolean(errors?.queries?.[0]) && Boolean(touched?.queries?.[0])}
                                            onChange={handleChange}
                                        />
                                    </FormControl>
                                    <>
                                        <IconButton
                                            onClick={() => onRemoveQuery()}
                                            icon='RemoveCircleOutline'
                                        />
                                        <Box ref={endOfFieldsRef}></Box>
                                    </>
                                </Wrapper>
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
                        <And>{translations.campaignEditor!.createFormAndText}</And>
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
                                        <>
                                            {index > 0 && (
                                                <TypoAnd>
                                                    {translations.campaignEditor!.createFormAndText}
                                                </TypoAnd>
                                            )}
                                            <NewFieldBox key={index}>
                                                <FormControl>
                                                    <label htmlFor={`filters[${index}].field`}>
                                                        {translations.campaignEditor!.contextSearchFormFilterLabel}
                                                    </label>
                                                    <Autocomplete
                                                        fullWidth
                                                        size="small"
                                                        value={filter.field ? { label: filter.field, id: filter.field } : null}
                                                        options={fields.map((fieldId) => ({
                                                            label: `${fieldMapByKeyId[fieldId].name}`,
                                                            id: fieldMapByKeyId[fieldId].name ?? '',
                                                        }))}
                                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                                        onChange={async (_, fieldValue) => {
                                                            const selectedField = fieldValue as { label: string; id: string; };
                                                            if (fieldValue) await getFieldStats(selectedField.id);
                                                            await setFieldValue(`filters[${index}].field`, selectedField?.label ?? null);
                                                            await setFieldTouched(`filters[${index}].value`, false);
                                                            await setFieldValue(`filters[${index}].value`, null);
                                                        }}
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                size="small"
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
                                                    {fieldStats[filter.field]?.length === 0 || !filter.field
                                                        ?
                                                        <NoDataContainer isError={Boolean((errors?.filters?.[index] as { field: string, value: string })?.value) && Boolean(touched?.filters?.[index]?.value)}>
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
                                                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                                                value={filterValues}
                                                                isLoading={!fieldStats[filter.field]}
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
                                                            />}
                                                </FormControl>
                                                <IconButton
                                                    icon='RemoveCircleOutline'
                                                    onClick={() => onRemoveFilter(index)} />
                                                <Box ref={endOfFieldsRef} />
                                            </NewFieldBox>
                                        </>
                                    );
                                }
                                )
                            }
                        </FormControl>
                        <AddFilterBox>
                            <Button
                                variant="text"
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
                            && values.queries[0].query.length === 0
                        }
                        data-automationtestid="form-savebutton"
                    >
                        {
                            (
                                currentContext?.queries?.length === 0
                                && !fieldStats
                            )
                                || !currentContext?.queries
                                ? translations.campaignEditor!.contextTabFindProductsLabel
                                : translations.campaignEditor!.contextFindProductSaveDialogLabel
                        }
                    </SubmitButton>
                </Box>
            </>
        );
    };

export default FindProductsForm;
