import { useState } from 'react';
import { ErrorMessage } from 'formik';
import { ProductFilter } from '@/models/ProductFilter';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { setGAManageRecordFormAction } from '@/store/google-analytics-settings-v2/action';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import googleAnalyticsRecordModifierClass from '@/enums/google-analytics-record-modifier-class';
import ClearRecordConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { DialogContainerBox } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/GoogleAnalyticsForm.style';
import { createProductFilterAction, updateProductFilterAction, toggleIsLoadingAction, removeProductFilterAction } from '@/store/product-filters/action';
import { validationSchema } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/manage-record-identifier-validation-schema';
import { AutoCompleteWithChip, Container, Title, AdminTitle, CheckboxContainer, Chip, ButtonContainer, ClearButton } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/ManageRecordIdentifierForm.style';

type FormData = Pick<ProductFilter, 'class' | 'enabled' | 'order' | 'type' | 'config'> & {
    config: {
        skuField: string[];
        days: string;
        ga4Enabled: boolean;
    };
};

const ManageRecordIdentifierForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { fields, fieldMapByKeyId } = useFields();
    const [isClearRecord, setIsClearRecord] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { productFilters } = useAppSelector((state: RootState) => state.productFiltersState);
    const { gaManageRecordFormState: googleAnalyticsManageRecordFormSate } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);
    const gaConversionData = productFilters.find(item => item.class === googleAnalyticsRecordModifierClass.GOOGLE_ANALYTICS_CONVERSION_DATA);
    const missingFields = fields.filter((fieldId: number) => !fieldMapByKeyId[fieldId]?.missing && fieldMapByKeyId[fieldId].sorted);

    const handleCloseForm = () => {
        appDispatch(setGAManageRecordFormAction({ type: 'CLOSE_FORM' }));
        appDispatch(toggleIsLoadingAction(true));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const transformedFormData = {
                class: formData.class,
                type: formData.type,
                enabled: formData.enabled,
                order: Number(formData.order),
                config: formData.config
            };
            if (gaConversionData) {
                await appDispatch(updateProductFilterAction(gaConversionData?.id ?? 0, { ...transformedFormData }));
            } else {
                await appDispatch(createProductFilterAction({ ...transformedFormData }));
            }
            appDispatch(setGAManageRecordFormAction({ type: 'FORM_RESETED' }));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const handleClearRecord = async () => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            await appDispatch(removeProductFilterAction(gaConversionData?.id ?? 0));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
            setIsClearRecord(false);
        }
    };

    const initialValues: FormData = {
        class: gaConversionData?.class ?? googleAnalyticsRecordModifierClass.GOOGLE_ANALYTICS_CONVERSION_DATA,
        enabled: gaConversionData?.enabled ?? false,
        type: gaConversionData?.type ?? 'output',
        order: gaConversionData?.order ?? 1,
        config: {
            skuField: Array.isArray(gaConversionData?.config?.skuField)
                ? gaConversionData.config.skuField.filter(
                    (sku): sku is string => typeof sku === 'string'
                )
                : [],
            days: String(gaConversionData?.config?.days ?? ''),
            ga4Enabled: Boolean(gaConversionData?.config?.ga4Enabled ?? false),
        },
    };

    return (
        <DialogForm
            initialValues={initialValues}
            enableReinitialize
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setGAManageRecordFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={googleAnalyticsManageRecordFormSate.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setGAManageRecordFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierDiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierDiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierDiscardChangesDialogDisagreeButtonText}
        >
            {({ errors, touched, values, handleChange, setFieldTouched, setFieldValue }) => {

                return (
                    <>
                        <DialogContainerBox>
                            {/* Dialog Body */}
                            <Box>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <AdminTitle>
                                    <Title>{translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierHeader}</Title>
                                    <Icons.LockOutlined />
                                </AdminTitle>
                                <Container>
                                    <FormControl>
                                        <label htmlFor={'config.skuField'}>
                                            {translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierSkuFieldLabel}
                                        </label>
                                        <AutoCompleteWithChip
                                            multiple
                                            size='small'
                                            disableCloseOnSelect
                                            options={missingFields.map((fieldId: number) => ({
                                                label: fieldMapByKeyId[fieldId].displayName,
                                                id: fieldId
                                            }))}
                                            value={values.config.skuField
                                                ? values.config.skuField.map(item => ({
                                                    label: item,
                                                    id: item
                                                }))
                                                : []
                                            }
                                            isOptionEqualToValue={(option, value) => option.label === value.label}
                                            onChange={async (_, newValue) => {
                                                await setFieldValue(
                                                    'config.skuField',
                                                    (newValue as { label: string; id: string | number; }[]).map(item => item.label)
                                                );
                                                if (!Array.isArray(newValue) || newValue.length === 0) {
                                                    setFieldTouched('config.skuField', true);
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
                                                    name='config.skuField'
                                                    variant='outlined'
                                                    placeholder={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierSkuFieldPlaceholderText}
                                                    error={touched.config?.skuField && Boolean(errors.config?.skuField)}
                                                    helperText={<ErrorMessage name='config.skuField' />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <label htmlFor='config.days'>
                                            {translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierdaysLabel}
                                        </label>
                                        <TextField
                                            size='small'
                                            name='config.days'
                                            variant='outlined'
                                            value={values.config.days}
                                            placeholder={translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierdaysPlaceholderText}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('config.days')}
                                            error={
                                                (errors.config?.days && touched.config?.days) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name='config.days' />}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <CheckboxContainer>
                                            <Checkbox
                                                size='large'
                                                color='primary'
                                                onChange={handleChange}
                                                name='config.ga4Enabled'
                                                checked={values.config.ga4Enabled}
                                            />
                                            <label htmlFor='enabled'>
                                                {translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierGA4Label}
                                            </label>
                                        </CheckboxContainer>
                                    </FormControl>
                                    <FormControl>
                                        <CheckboxContainer>
                                            <Checkbox
                                                size='large'
                                                color='primary'
                                                onChange={handleChange}
                                                name='enabled'
                                                checked={values.enabled}
                                            />
                                            <label htmlFor='enabled'>
                                                {translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierActiveLabel}
                                            </label>
                                        </CheckboxContainer>
                                    </FormControl>
                                </Container>
                            </Box>
                        </DialogContainerBox>
                        {/* Dialog Action */}
                        <Box data-dialog='action'>
                            <ButtonContainer>
                                <Box>
                                    <ClearButton
                                        variant='outlined'
                                        onClick={() => setIsClearRecord(true)}
                                        disabled={!gaConversionData}
                                    >
                                        {translations.googleAnalyticsConfigurations!.clearRecordIdentifiersButtonText}
                                    </ClearButton>
                                </Box>
                                <Box>
                                    <Button
                                        disabled={isSaving}
                                        variant='outlined'
                                        onClick={() => {
                                            appDispatch(setGAManageRecordFormAction({ type: googleAnalyticsManageRecordFormSate.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                            if (!googleAnalyticsManageRecordFormSate.edited) {
                                                appDispatch(toggleIsLoadingAction(true));
                                            }
                                        }}
                                        data-automationtestid='form-discardbutton'
                                    >
                                        {translations.googleAnalyticsConfigurations!.formDiscardButtonLabel}
                                    </Button>
                                    <SubmitButton
                                        isSaving={isSaving}
                                        data-automationtestid='form-savebutton'
                                    >
                                        {translations.googleAnalyticsConfigurations!.formSaveButtonLabel}
                                    </SubmitButton>
                                </Box>
                            </ButtonContainer>
                        </Box>
                        <ClearRecordConfirmationActionDialog
                            openDialog={isClearRecord}
                            handleClose={() => setIsClearRecord(false)}
                            handleAction={handleClearRecord}
                            confirmationText={<>
                                {translations.googleAnalyticsConfigurations!.clearRecordDiscardChangesDialogConfirmationText}
                                <br />
                                <br />
                                {translations.googleAnalyticsConfigurations!.clearRecordDiscardChangesDialogConfirmationText1}
                            </>}
                            title={translations.googleAnalyticsConfigurations!.clearRecordDiscardChangesDialogTitle}
                            agreeText={translations.googleAnalyticsConfigurations!.clearRecordDiscardChangesDialogAgreeButtonText}
                            disagreeText={translations.googleAnalyticsConfigurations!.clearRecordDiscardChangesDialogDisagreeButtonText}
                            loading={isSaving}
                        />
                    </>
                );
            }}
        </DialogForm>
    );
};

export default ManageRecordIdentifierForm;
