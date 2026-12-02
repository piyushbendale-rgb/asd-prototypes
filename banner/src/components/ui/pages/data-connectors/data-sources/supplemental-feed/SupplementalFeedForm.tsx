import { useState } from 'react';
import { ErrorMessage } from 'formik';
import { useRouter } from 'next/router';
import { UserRole } from '@/enums/user-roles';
import { ProductFilter } from '@/models/ProductFilter';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import JsonEditor from '@/components/ui/common/json-editor/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/supplemental-feed/validation-schema';
import { productFilterType } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/constants';
import { createProductFilterAction, getProductFiltersAction, updateProductFilterAction, setFormAction } from '@/store/product-filters/action';
import { SupplementalFeedConfig, externalFieldFilterType } from '@/components/ui/pages/data-connectors/data-sources/supplemental-feed/constants';
import { Container, FormControl, JsonEditorBox } from '@/components/ui/pages/data-connectors/data-sources/supplemental-feed/style/SupplementalFeedForm.style';

type FormData = Omit<ProductFilter, 'config'> & {
    config: string,
};

const SupplementalFeedForm = () => {
    const { currentProductFilter, formState } = useAppSelector((state: RootState) => state.productFiltersState);
    const [isSaving, setIsSaving] = useState(false);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);

            const parsedConfig = JSON.parse(formData.config);

            const transformedFormData = {
                class: formData.class,
                type: formData.type,
                order: Number(formData.order),
                config: parsedConfig,
                enabled: true
            };

            if (currentProductFilter?.id) {
                await appDispatch(updateProductFilterAction(currentProductFilter.id, transformedFormData));
            } else {
                const recordModifierId = await appDispatch(createProductFilterAction(transformedFormData));

                if (recordModifierId) {
                    const targetPath = `/data-connectors/data-sources/supplemental-feed?id=${recordModifierId}`;
                    if (router.asPath !== targetPath) {
                        await router.push(targetPath, undefined, { shallow: true });
                    }
                }
            }
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            appDispatch(getProductFiltersAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        type: currentProductFilter?.type ?? externalFieldFilterType.input,
        order: currentProductFilter?.order ?? 1,
        class: currentProductFilter?.class ?? 'ExternalFields',
        config: JSON.stringify(currentProductFilter?.config, null, 2) ?? SupplementalFeedConfig.CSV,
        enabled: currentProductFilter?.enabled ?? true
    };

    return (
        <Box sx={{ width: '100%' }}>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={() => validationSchema(translations)}

                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.supplementalFeed!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.supplementalFeed!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.supplementalFeed!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.supplementalFeed!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, setFieldValue, setFieldTouched }) => {
                    return (
                        <>
                            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                                <FormActionSavebar
                                    discardButtonLabel={translations.supplementalFeed!.supplementaryProductFilterFormDiscardChangesButtonLabel}
                                    submitButtonLabel={translations.supplementalFeed!.supplementaryProductFilterFormSaveChangesButtonLabel}
                                    message={translations.supplementalFeed!.supplementaryProductFilterFormActionSnackbarMessage}
                                    onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                    isSaving={isSaving}
                                    open={formState.edited}
                                />
                            </SecuredRoleBasedAccess>
                            {/* Dialog Action */}
                            <Box data-dialog="body">
                                <Container>
                                    <Box>
                                        <FormControl>
                                            <label htmlFor={'class'}>
                                                {translations.supplementalFeed!.createFormProductFilterClassTitle}
                                            </label>
                                            <TextField
                                                size="small"
                                                name='class'
                                                fullWidth
                                                variant="outlined"
                                                value={values.class}
                                                error={touched.class && Boolean(errors?.class ?? false)}
                                                disabled
                                                helperText={<ErrorMessage name="class" />}
                                            />

                                        </FormControl>

                                        <FormControl sx={{ p: 0 }}>
                                            <label htmlFor={'type'}>
                                                {translations.supplementalFeed!.createFormProductFilterTypeTitle}
                                            </label>
                                            <StandardSelect
                                                size="small"
                                                displayEmpty
                                                name='type'
                                                fullWidth
                                                variant="outlined"
                                                value={values.type}
                                                error={touched.type && Boolean(errors?.type ?? false)}
                                                onChange={(event: any) => setFieldValue('type', event.target.value)}
                                                helperText={<ErrorMessage name="type" />}
                                            >
                                                {Object.keys(productFilterType).map((filterType: string, index: number) => (
                                                    <MenuItem key={index} value={productFilterType[filterType]}>
                                                        {translations.supplementalFeed?.[`createFormProductFilterTypeLabel-${filterType}`]}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </FormControl>

                                        <FormControl sx={{ p: 0 }}>
                                            <label htmlFor={'order'}>
                                                {translations.supplementalFeed!.createFormProductFilterOrderTitle}
                                            </label>
                                            <TextField
                                                fullWidth
                                                id="order"
                                                size="small"
                                                name="order"
                                                variant="outlined"
                                                value={values.order}
                                                placeholder={translations.supplementalFeed!.createFormProductFilterOrderLabel}
                                                onChange={(event) => setFieldValue('order', event.target.value)}
                                                error={(errors.order && touched.order) || false}
                                                onKeyDown={() => setFieldTouched('order')}
                                                helperText={<ErrorMessage name="order" />}
                                            />
                                        </FormControl>
                                    </Box>
                                    <Box>
                                        <FormControl>
                                            <label>{translations.supplementalFeed!.createFormFilterScriptTitle}</label>
                                            <JsonEditor
                                                jsonString={values.config}
                                                handleChange={(newValue: string) => setFieldValue('config', newValue)}
                                            />
                                            <JsonEditorBox>
                                                {errors.config && typeof errors.config === 'string' && (
                                                    <FormHelperText className='Mui-error'>{errors.config}</FormHelperText>
                                                )}
                                            </JsonEditorBox>
                                        </FormControl>
                                    </Box>
                                </Container>
                            </Box>
                        </>
                    );
                }}
            </PageForm>
        </Box>
    );
};

export default SupplementalFeedForm;
