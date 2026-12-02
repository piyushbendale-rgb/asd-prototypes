import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { ProductFilter } from '@/models/ProductFilter';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import JsonEditor from '@/components/ui/common/json-editor/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import GroovyEditor from '@/components/ui/common/groovy-editor/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ProductFilterClass } from '@/components/ui/pages/data-configurations/data-transformations/constants';
import { validationSchema } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/validation-schema';
import { createProductFilterAction, updateProductFilterAction, getProductFiltersAction, setFormAction } from '@/store/product-filters/action';
import { productFilterType, productFilterClassConfig } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/constants';
import { FormControl, DoubleFieldContainer, JsonEditorBox, Container, EmptyCode } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/styles/ProductFilterForm.style';

type FormData = Omit<ProductFilter, 'config' | 'enabled' | 'id'> & {
    config: string,
    groovyScript: string,
    newFields: string
};

const ProductFilterForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentProductFilter, productFilters } = useAppSelector((state: RootState) => state.productFiltersState);

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);

            let parsedConfig = JSON.parse(formData.config);
            if (formData.class === 'Script') {
                parsedConfig = {
                    documentBinding: 'doc',
                    outputBinding: 'index',
                    newFields: formData.newFields.split(',').map(x => x.trim()).filter(x => x.length),
                    script: formData.groovyScript
                };
            }

            const transformedFormData = {
                class: formData.class,
                type: formData.type,
                order: Number(formData.order),
                config: parsedConfig
            };

            if (formState.formType === 'create') {
                await appDispatch(createProductFilterAction({ ...transformedFormData, enabled: true }));
            } else if (formState.formType === 'edit' && currentProductFilter) {
                await appDispatch(updateProductFilterAction(currentProductFilter?.id ?? 0, { ...transformedFormData, enabled: currentProductFilter.enabled }));
            }

            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getProductFiltersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        type: productFilterType.input,
        order: 1,
        class: '',
        config: '',
        groovyScript: '',
        newFields: ''
    };

    if (formState.formType === 'edit') {
        initialValues = {
            type: currentProductFilter?.type ?? productFilterType.input,
            order: currentProductFilter?.order ?? 1,
            class: currentProductFilter?.class ?? '',
            config: JSON.stringify(currentProductFilter?.config, null, 2),
            groovyScript: currentProductFilter?.class === 'Script' ? (currentProductFilter.config.script as string) : '',
            newFields: currentProductFilter?.class === 'Script' ? (currentProductFilter.config.newFields as string[]).join(', ') : '',
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, productFilters, currentProductFilter)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.productFilters!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.productFilters!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.productFilters!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.productFilters!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <br></br>

                        <Container>
                            <Box>
                                <FormControl>
                                    <label htmlFor={'class'}>
                                        {translations.productFilters!.createFormProductFilterClassTitle}
                                    </label>
                                    <StandardSelect
                                        size="small"
                                        displayEmpty
                                        name='class'
                                        fullWidth
                                        variant="outlined"
                                        value={values.class}
                                        onKeyDown={() => setFieldTouched('class')}
                                        error={touched.class && Boolean(errors?.class ?? false)}
                                        onChange={async (event: any) => {
                                            await setFieldValue('class', event.target.value);
                                            setFieldValue('config', productFilterClassConfig[event.target.value]);
                                            if (event.target.value === 'Script') {
                                                const parsedScript = JSON.parse(productFilterClassConfig[event.target.value]);
                                                setFieldValue('groovyScript', parsedScript.script);
                                                setFieldValue('newFields', parsedScript.newFields.join(', '));
                                            }
                                        }}
                                        helperText={<ErrorMessage name="class" />}
                                    >
                                        <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                            {translations.productFilters!.createFormProductFilterClassSelectLabel}
                                        </MenuItem>
                                        {Object.keys(ProductFilterClass).map((filterClass: string, index: number) => (
                                            <MenuItem key={index + 1} value={ProductFilterClass[filterClass]}>
                                                {translations.productFilters?.[`createFormProductFilterClassLabel-${filterClass}`]}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </FormControl>

                                <DoubleFieldContainer>
                                    <FormControl sx={{ p: 0 }}>
                                        <label htmlFor={'type'}>
                                            {translations.productFilters!.createFormProductFilterTypeTitle}
                                        </label>
                                        <StandardSelect
                                            size="small"
                                            displayEmpty
                                            name='type'
                                            fullWidth
                                            variant="outlined"
                                            value={values.type}
                                            onKeyDown={() => setFieldTouched('type')}
                                            error={touched.type && Boolean(errors?.type ?? false)}
                                            onChange={(event: any) => setFieldValue('type', event.target.value)}
                                            helperText={<ErrorMessage name="type" />}
                                        >
                                            {Object.keys(productFilterType).map((filterType: string, index: number) => (
                                                <MenuItem key={index} value={productFilterType[filterType]}>
                                                    {translations.productFilters?.[`createFormProductFilterTypeLabel-${filterType}`]}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </FormControl>

                                    <FormControl sx={{ p: 0 }}>
                                        <label htmlFor={'order'}>
                                            {translations.productFilters!.createFormProductFilterOrderTitle}
                                        </label>
                                        <TextField
                                            fullWidth
                                            id="order"
                                            size="small"
                                            name="order"
                                            variant="outlined"
                                            value={values.order}
                                            onKeyDown={() => setFieldTouched('order')}
                                            placeholder={translations.productFilters!.createFormProductFilterOrderLabel}
                                            onChange={(event) => {
                                                const value = event.target.value;
                                                if (/^\d*$/.test(value)) {
                                                    setFieldValue('order', value === '' ? '' : Number(value));
                                                }
                                            }}
                                            error={(errors.order && touched.order) || false}
                                            helperText={<ErrorMessage name="order" />}
                                        />
                                    </FormControl>
                                </DoubleFieldContainer>

                                {
                                    values.class === 'Script' &&
                                    <FormControl>
                                        <label htmlFor={'newFields'}>
                                            {translations.productFilters!.createFormProductFilterNewFieldsTitle}
                                        </label>
                                        <TextField
                                            fullWidth
                                            id="newFields"
                                            name="newFields"
                                            multiline
                                            minRows={6}
                                            maxRows={6}
                                            variant="outlined"
                                            value={values.newFields}
                                            placeholder={translations.productFilters!.createFormProductFilterNewFieldsLabel}
                                            onChange={(event) => setFieldValue('newFields', event.target.value)}
                                            error={(errors.newFields && touched.newFields) || false}
                                            helperText={<ErrorMessage name="newFields" />}
                                        />
                                    </FormControl>
                                }
                            </Box>
                            <Box>
                                {
                                    values.class === 'Script'
                                        ? <FormControl>
                                            <label>{translations.productFilters!.createFormProductFilterGroovyConfigLabel}</label>
                                            <GroovyEditor
                                                script={values.groovyScript}
                                                handleChange={(newValue: string) => setFieldValue('groovyScript', newValue)}
                                            />
                                            <br />
                                        </FormControl>
                                        : (values.class.length > 0 && values.class !== 'Script')
                                            ? <FormControl>
                                                <label>{translations.productFilters!.createFormProductFilterJSONConfigLabel}</label>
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
                                            : <EmptyCode>
                                                <label>{translations.productFilters!.createFormEmptyProductFilterLabel}</label>
                                                <Box>
                                                    <Icons.CodeOutlined />
                                                    <Typography>
                                                        {translations.productFilters!.createFormEmptyProductFilterTitle}
                                                    </Typography>
                                                    <Typography>
                                                        {translations.productFilters!.createFormEmptyProductFilterSubtitle}
                                                    </Typography>
                                                </Box>
                                                <br />
                                            </EmptyCode>
                                }
                            </Box>
                        </Container>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.productFilters!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.productFilters!.createFormSaveProductFilterButtonLabel
                                    : translations.productFilters!.createFormEditProductFilterButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default ProductFilterForm;
