import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { FormControl } from '@mui/material';
import { Website } from '@/models/Websites';
import IndustryType from '@/enums/industry-type';
import { getWindowItem } from '@/store/windowStore';
import { PlatformType } from '@/enums/platform-type';
import { FeedNameType } from '@/enums/feed-name-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getDevNoteAction } from '@/store/dev-notes/action';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import { updateWebsiteAction, setFormAction } from '@/store/websites/action';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { validationSchema } from '@/components/ui/pages/website-settings/site-information/validation-schema-website-info';
import { Option, LabelBox, IdBox, TabContentBox, Container, DoubleFields, AutoCompleteWithChip, Chip } from '@/components/ui/pages/website-settings/site-information/styles/WebsiteInfo.style';

type FormData = Pick<Website,
    'name' | 'platform' | 'priorityType' | 'domainName' | 'currencyCode' | 'catalogWebsiteId' | 'migrationCode' | 'extractorSize' | 'transformerSize'
> & {
    industry: { id: string; label: string }[];
};

const WebsiteInfo = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [keyword, setKeyword] = useState(null as string | null);
    const { envConfig } = useAppSelector((state: RootState) => state.appConfigState);
    const { currentUser } = useAppSelector((state: RootState) => state.usersState);
    const { firstFeed: { name } } = useAppSelector((state: RootState) => state.feedsState);
    const { selectedWebsite, formState, catelogWebsites, priorityTypes, currencies } = useAppSelector((state: RootState) => state.websitesState);
    const { extractorSizes } = useAppSelector((state: RootState) => state.extractorSizesState);
    const [isSaving, setIsSaving] = useState(false);
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const { transformerSizes } = useAppSelector((state: RootState) => state.transformerSizesState);

    const initialValues: FormData = {
        name: selectedWebsite?.name ?? '',
        domainName: selectedWebsite?.domainName ?? '',
        platform: selectedWebsite?.platform ?? '',
        priorityType: selectedWebsite?.priorityType ?? priorityTypes.defaultValue,
        currencyCode: selectedWebsite?.currencyCode ?? '',
        industry: selectedWebsite?.industry
            ? selectedWebsite.industry.split(';').map(value => ({
                id: value,
                label: value,
            }))
            : [],
        catalogWebsiteId: selectedWebsite.catalogWebsiteId || 0,
        migrationCode: selectedWebsite?.migrationCode ?? '',
        extractorSize: selectedWebsite?.extractorSize ?? extractorSizes[0]?.name ?? '',
        transformerSize: selectedWebsite?.transformerSize ?? transformerSizes[0]?.name ?? ''
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            await appDispatch(updateWebsiteAction({
                ...selectedWebsite,
                ...formData,
                industry: formData.industry.map(item => item.label).join(';'),
                catalogWebsiteId: formData.catalogWebsiteId
            }));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getDevNoteAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.websiteInfo!.tabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.websiteInfo!.tabPanelSubheaderLabel}
                    </Typography>
                </Box>
            </TabContentBox>

            <PageForm
                enableReinitialize
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations)}
                onSubmit={handleSubmit}

                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(false);
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(true);
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.siteInformation!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.siteInformation!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.siteInformation!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.siteInformation!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, setFieldValue, setFieldTouched, handleChange }) => {
                    const selectedCatalogWebsite = values.catalogWebsiteId && websitesMapBySiteId
                        ? Object.values(websitesMapBySiteId).find((item) => item.id === values.catalogWebsiteId)
                        : null;
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.siteInformation!.createFormDiscardChangesButtonLabel}
                                submitButtonLabel={translations.siteInformation!.createFormSaveChangesButtonLabel}
                                message={translations.siteInformation!.createFormActionSnackbarMessage}
                                onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                isSaving={isSaving}
                                open={formState.edited}
                            />
                            <Container>
                                <DoubleFields>
                                    <FormControl>
                                        <label htmlFor='name'>
                                            {translations.websiteInfo!.websitInfoFormNameLabel}
                                        </label>
                                        <TextField
                                            name='name'
                                            size='small'
                                            variant='outlined'
                                            value={values.name}
                                            placeholder={translations.websiteInfo!.websitInfoFormNamePlaceholderText}
                                            onChange={handleChange}
                                            error={
                                                (errors.name && touched.name) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name='name' />}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor='domainName'>
                                            {translations.websiteInfo!.websitInfoFormDomainNameLabel}
                                        </label>
                                        <TextField
                                            name='domainName'
                                            size='small'
                                            variant='outlined'
                                            value={values.domainName}
                                            placeholder={translations.websiteInfo!.websitInfoFormDomainNamePlaceholderText}
                                            onChange={handleChange}
                                            error={
                                                (errors.domainName && touched.domainName) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name='domainName' />}
                                        />
                                    </FormControl>
                                    {envConfig?.SITE_ROOT_ADMINS?.split(',').includes(currentUser?.email ?? '')
                                        && <FormControl>
                                            <label htmlFor={'priorityType'}>
                                                {translations.websiteInfo!.websitInfoFormPriorityTypeLabel}
                                            </label>
                                            <StandardSelect
                                                name='priorityType'
                                                size='small'
                                                fullWidth
                                                variant='outlined'
                                                value={values.priorityType}
                                                placeholder={translations.websiteInfo!.websitInfoFormPriorityTypePlaceholderText}
                                                error={touched.priorityType && Boolean(errors?.priorityType ?? false)}
                                                onChange={handleChange}
                                                helperText={<ErrorMessage name={'priorityType'} />}
                                            >
                                                {priorityTypes.values.map((priority) => (
                                                    <MenuItem key={priority.key} value={priority.value}>
                                                        {priority.value}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </FormControl>
                                    }
                                    <FormControl>
                                        <label htmlFor='currencyCode'>
                                            {translations.websiteInfo!.websitInfoFormDefaultCurrencyLabel}
                                        </label>
                                        <Autocomplete
                                            id='currencyCode'
                                            options={currencies.filter((currency) => currency.enabled).map((currency) => ({
                                                id: currency.code,
                                                label: `${currency.code} - ${currency.description}`,
                                            }))}
                                            value={
                                                values.currencyCode
                                                    ? {
                                                        id: values.currencyCode,
                                                        label: `${values.currencyCode} - ${currencies.find((currency) => currency.code === values.currencyCode)?.description ?? ''}`
                                                    }
                                                    : null
                                            }
                                            onChange={async (_, value) => {
                                                const fieldValue = value as { label: string; id: string | number; };
                                                await setFieldValue('currencyCode', fieldValue?.id ?? '');
                                                if (!fieldValue) {
                                                    setFieldTouched('currencyCode', true);
                                                }
                                            }}
                                            isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    size='small'
                                                    variant='outlined'
                                                    fullWidth
                                                    name='currencyCode'
                                                    value={values.currencyCode}
                                                    error={touched.currencyCode && Boolean(errors?.currencyCode ?? false)}
                                                    placeholder={translations.websiteInfo!.websitInfoFormDefaultCurrencyPlaceholderText}
                                                    helperText={<ErrorMessage name={'currencyCode'} />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor={'industry'}>
                                            {translations.websiteInfo!.websitInfoFormIndustryLabel}
                                        </label>
                                        <AutoCompleteWithChip
                                            multiple
                                            size='small'
                                            disableCloseOnSelect
                                            options={Object.entries(IndustryType).map(([key, value]) => ({
                                                id: key,
                                                label: value,
                                            }))}
                                            value={values.industry}
                                            isOptionEqualToValue={(option, value) => option.label === value.label}
                                            onChange={async (_event, newValue) => {
                                                await setFieldValue('industry', newValue);
                                                if (!Array.isArray(newValue) || newValue.length === 0) {
                                                    setFieldTouched('industry', true);
                                                }
                                            }}
                                            renderTags={(selected, getTagProps) =>
                                                selected.map((option, index) => {
                                                    const { key: _key, ...tagProps } = getTagProps({ index });
                                                    return (
                                                        <Chip
                                                            key={option.id}
                                                            label={option.label}
                                                            {...tagProps}
                                                            deleteIcon={<Icons.Close />}
                                                        />
                                                    );
                                                })
                                            }
                                            renderOption={(props, option, { selected }) => {
                                                return (
                                                    <li {...props}>
                                                        <Checkbox
                                                            style={{ marginRight: 8 }}
                                                            checked={selected}
                                                        />
                                                        {option.label}
                                                    </li>
                                                );
                                            }}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    fullWidth
                                                    name='industry'
                                                    variant='outlined'
                                                    placeholder={translations.websiteInfo!.websitInfoFormIndustryPlaceholderText}
                                                    error={touched.industry && Boolean(errors.industry)}
                                                    helperText={<ErrorMessage name='industry' />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor={'platform'}>
                                            {translations.websiteInfo!.websitInfoFormPlatformLabel}
                                        </label>
                                        <Autocomplete
                                            options={Object.entries(PlatformType).map(([key, value]) => ({
                                                id: key,
                                                label: value,
                                            }))}
                                            value={values.platform}
                                            onChange={async (_, value) => {
                                                const fieldValue = value as { label: string; id: string | number; };
                                                await setFieldValue('platform', fieldValue?.label ?? '');
                                                if (!fieldValue) {
                                                    setFieldTouched('platform', true);
                                                }
                                            }}
                                            isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    fullWidth
                                                    name='platform'
                                                    size='small'
                                                    variant='outlined'
                                                    value={values.platform}
                                                    error={touched.platform && Boolean(errors?.platform ?? false)}
                                                    placeholder={translations.websiteInfo!.websitInfoFormPlatformPlaceholderText}
                                                    helperText={<ErrorMessage name={'platform'} />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    {name !== FeedNameType.CATALOG &&
                                        <FormControl>
                                            <label htmlFor='catalogWebsiteId'>
                                                {translations.websiteInfo!.catalogWebsiteLabel}
                                            </label>
                                            <Autocomplete
                                                onInputChange={async (_, newInputValue, reason) => {
                                                    if (reason === 'input') {
                                                        setKeyword(newInputValue);
                                                        await Promise.all([
                                                            setFieldValue('catalogWebsiteId', null),
                                                        ]);
                                                        setFieldTouched('catalogWebsiteId', true);
                                                    }
                                                }}
                                                value={selectedCatalogWebsite
                                                    ? {
                                                        label: selectedCatalogWebsite.name ?? '',
                                                        id: `${selectedCatalogWebsite.id} | ${values.catalogWebsiteId}`,
                                                    }
                                                    : null
                                                }
                                                onChange={async (_, value) => {
                                                    const fieldValue = value as { id: number; label: string; value: number };
                                                    if (fieldValue) {
                                                        await Promise.all([
                                                            setFieldValue('catalogWebsiteId', fieldValue.value || 0),
                                                        ]);
                                                        setFieldTouched('catalogWebsiteId', false);
                                                        setKeyword(null);
                                                    } else {
                                                        await Promise.all([
                                                            setFieldValue('catalogWebsiteId', null),
                                                        ]);
                                                        setFieldTouched('catalogWebsiteId', true);
                                                    }
                                                }}
                                                isOptionEqualToValue={(option, value) => {
                                                    return option.id === value.id;
                                                }}
                                                renderOption={(props, option) => (
                                                    <Option {...props}>
                                                        <LabelBox><TextHighlighter text={option.label} keyword={keyword} /></LabelBox>
                                                        <IdBox><TextHighlighter text={option.id.toString()} keyword={keyword} /></IdBox>
                                                    </Option>
                                                )}
                                                filterOptions={(options, state) => {
                                                    const keyword = state.inputValue.toLowerCase().trim();
                                                    return options.filter(
                                                        (option) =>
                                                            option.label.toString().toLowerCase().includes(keyword) ||
                                                            option.id.toString().toLowerCase().includes(keyword)
                                                    );
                                                }}
                                                options={catelogWebsites
                                                    .map((siteId) => ({
                                                        label: websitesMapBySiteId?.[siteId].name ?? '',
                                                        id: (websitesMapBySiteId?.[siteId].id ?? 0) + ' | ' + siteId,
                                                        value: websitesMapBySiteId?.[siteId].id
                                                    }))}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        fullWidth
                                                        size='small'
                                                        name='catalogWebsiteId'
                                                        variant='outlined'
                                                        error={touched.catalogWebsiteId && Boolean(errors?.catalogWebsiteId ?? false)}
                                                        onKeyDown={() => {
                                                            ['catalogWebsiteId'].forEach(field => setFieldTouched(field));
                                                        }}
                                                        placeholder={translations.websiteInfo!.catalogWebsitePlaceholderText}
                                                        helperText={<ErrorMessage name={'catalogWebsiteId'} />}
                                                    />
                                                )}
                                            />
                                        </FormControl>
                                    }
                                    <FormControl>
                                        <label htmlFor='migrationCode'>
                                            {translations.websiteInfo!.websitInfoFormMigrationCodeLabel}
                                        </label>
                                        <TextField
                                            name='migrationCode'
                                            size='small'
                                            variant='outlined'
                                            value={values.migrationCode}
                                            placeholder={translations.websiteInfo!.websitInfoFormMigrationCodePlaceholderText}
                                            onChange={handleChange}
                                            error={
                                                (errors.migrationCode && touched.migrationCode) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name='migrationCode' />}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor={'extractorSize'}>
                                            {translations.websiteInfo!.websitInfoFormExtractorSizeText}
                                        </label>
                                        <StandardSelect
                                            fullWidth
                                            size='small'
                                            variant='outlined'
                                            name='extractorSize'
                                            value={values.extractorSize}
                                            renderValue={(selected: any) =>
                                                extractorSizes.find(size => size.name === selected)?.description ?? selected
                                            }
                                            placeholder={translations.websiteInfo!.websitInfoFormExtractorSizePlaceholderText}
                                            error={touched.extractorSize && Boolean(errors?.extractorSize ?? false)}
                                            onChange={handleChange}
                                            helperText={<ErrorMessage name={'extractorSize'} />}
                                        >
                                            {extractorSizes.map((size) => (
                                                <MenuItem key={size.id} value={size.name}>
                                                    {size.description}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor={'transformerSize'}>
                                            {translations.websiteInfo!.websitInfoFormTransformerSizeText}
                                        </label>
                                        <StandardSelect
                                            fullWidth
                                            size='small'
                                            variant='outlined'
                                            name='transformerSize'
                                            value={values.transformerSize}
                                            renderValue={(selected: any) =>
                                                transformerSizes.find(size => size.name === selected)?.description ?? selected
                                            }
                                            placeholder={translations.websiteInfo!.websitInfoFormTransformerSizePlaceholderText}
                                            error={touched.transformerSize && Boolean(errors?.transformerSize ?? false)}
                                            onChange={handleChange}
                                            helperText={<ErrorMessage name={'transformerSize'} />}
                                        >
                                            {transformerSizes.map((size) => (
                                                <MenuItem key={size.id} value={size.name}>
                                                    {size.description}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </FormControl>
                                </DoubleFields>
                            </Container>
                        </>
                    );
                }}
            </PageForm>
        </>
    );
};

export default WebsiteInfo;
