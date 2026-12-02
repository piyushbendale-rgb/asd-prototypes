import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { getIn, useFormik } from 'formik';
import { TextareaAutosize } from '@mui/material';
import { ProcessedError } from '@/store/responseHandling/action';
import { useAppDispatch, useTranslation } from '@/store';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { Asset, ASSET_TYPES, AssetType, SaveAsset } from '@/models/Asset';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { createAssetAction, updateAssetAction } from '@/store/assets/action';
import { ErrorText, FormControl, HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { MAX_ASSET_NAME_LENGTH } from '@/components/ui/pages/visual-promotions/assets/helpers';
import { Fields, ImagePreview, Note, WideDialog } from '@/components/ui/pages/visual-promotions/assets/styles/AssetDialog.style';

const emptyAsset = (type: AssetType): SaveAsset => ({ name: '', type, src: '', html: '', alt: '' });

// Add New Asset / Edit Asset, from the Assets page or from a banner's Choose from Assets dialog (which fixes the
// type to the banner content's). An image is a link plus alt text, a video is a link, HTML is written in place.
// The type can't change once saved. onSaved gets the saved asset (new ones only).
const AssetDialog: React.FC<
    {
        open: boolean;
        asset: Asset | null;
        lockedType?: AssetType;
        onClose: () => void;
        onSaved?: (_asset: Asset) => void;
    }
> = (
    {
        open,
        asset,
        lockedType,
        onClose,
        onSaved
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.assets!;
        const validations = translations.application!.validations;
        const [errors, setErrors] = useState<Array<string>>([]);
        // The image link shown in the preview: set when the link field loses focus, so it doesn't load every keystroke.
        const [previewSrc, setPreviewSrc] = useState<string>('');
        const [previewFailed, setPreviewFailed] = useState(false);
        const isEdit = Boolean(asset);
        const typeFixed = isEdit || Boolean(lockedType);

        const formik = useFormik<SaveAsset>({
            initialValues: asset
                ? { name: asset.name, type: asset.type, src: asset.src, html: asset.html, alt: asset.alt }
                : emptyAsset(lockedType ?? 'image'),
            enableReinitialize: true,
            validationSchema: Yup.object({
                name: Yup.string().trim().required(validations.required)
                    .max(MAX_ASSET_NAME_LENGTH, validations.maxLength.replace('__length__', String(MAX_ASSET_NAME_LENGTH))),
                src: Yup.string().when('type', ([type], schema) => (type === 'html' ? schema : schema.trim().required(validations.required))),
                alt: Yup.string().when('type', { is: 'image', then: (schema) => schema.trim().required(validations.required) }),
                html: Yup.string().when('type', { is: 'html', then: (schema) => schema.trim().required(validations.required) }),
            }),
            onSubmit: async (values) => {
                const data: SaveAsset = { ...values, name: values.name.trim(), src: values.src.trim(), alt: values.alt.trim() };
                setErrors([]);
                try {
                    if (asset) {
                        await appDispatch(updateAssetAction(asset.id, data));
                    } else {
                        // The store's dispatch type doesn't carry a thunk's return value.
                        const created = await appDispatch(createAssetAction(data)) as unknown as Asset | null;
                        if (created && onSaved) onSaved(created);
                    }
                    onClose();
                } catch (error) {
                    setErrors((error as ProcessedError).errorStringSet ?? []);
                }
            },
        });
        const { values, setFieldValue } = formik;

        useEffect(() => {
            if (!open) return;
            setErrors([]);
            setPreviewSrc(asset?.type === 'image' ? asset.src : '');
            setPreviewFailed(false);
            formik.resetForm();
            // Only when the dialog opens.
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [open]);

        const errorFor = (field: keyof SaveAsset): string | undefined =>
            (getIn(formik.touched, field) || formik.submitCount > 0) ? getIn(formik.errors, field) : undefined;

        const textField = (
            field: 'name' | 'alt' | 'src',
            label: string,
            placeholder: string,
            help?: string,
            onBlur?: () => void
        ) => (
            <FormControl>
                <label htmlFor={`asset-${field}`}>{label}</label>
                <TextField
                    id={`asset-${field}`}
                    size='small'
                    fullWidth
                    variant='outlined'
                    value={values[field]}
                    placeholder={placeholder}
                    error={Boolean(errorFor(field))}
                    helperText={errorFor(field)}
                    onChange={(event) => setFieldValue(field, event.target.value)}
                    onBlur={() => {
                        formik.setFieldTouched(field);
                        onBlur?.();
                    }}
                    data-automationtestid={`asset-${field}-textfield`}
                />
                {help && !errorFor(field) && <HelpText sx={{ mt: '4px' }}>{help}</HelpText>}
            </FormControl>
        );

        return (
            <WideDialog
                width={520}
                open={open}
                onClose={onClose}
                onDisagree={onClose}
                onAgree={() => formik.submitForm()}
                loading={formik.isSubmitting}
                title={isEdit ? t.dialogEditTitle : t.dialogCreateTitle}
                agreeText={isEdit ? t.dialogEditAgree : t.dialogCreateAgree}
                disagreeText={t.dialogCancel}
            >
                <Fields data-automationtestid='asset-dialog'>
                    {errors.length > 0 && <ErrorBanner messages={errors} />}
                    {asset && asset.usedIn.length > 0 && <Note>{t.dialogEditUsedNote}</Note>}

                    <FormControl>
                        <label>{t.dialogTypeLabel}</label>
                        <Tabs
                            value={ASSET_TYPES.indexOf(values.type)}
                            onChange={(_event: React.SyntheticEvent, index: number) => {
                                setPreviewSrc('');
                                formik.setValues({ ...emptyAsset(ASSET_TYPES[index]), name: values.name });
                            }}
                        >
                            {ASSET_TYPES.map((type, index) => (
                                <Tab
                                    key={type}
                                    value={index}
                                    label={t[`type-${type}`]}
                                    disabled={typeFixed && values.type !== type}
                                    data-automationtestid={`asset-type-${type}-tab`}
                                />
                            ))}
                        </Tabs>
                        {isEdit && <HelpText sx={{ mt: '4px' }}>{t.dialogTypeLockedHelp}</HelpText>}
                    </FormControl>

                    {textField('name', t.dialogNameLabel, t.dialogNamePlaceholder, t.dialogNameHelp)}

                    {values.type === 'image' && (
                        <>
                            {textField('src', t.dialogImageUrlLabel, t.dialogImageUrlPlaceholder, undefined, () => {
                                setPreviewFailed(false);
                                setPreviewSrc(values.src.trim());
                            })}
                            {previewSrc && (
                                <ImagePreview data-automationtestid='asset-image-preview'>
                                    {previewFailed
                                        ? <HelpText>{t.dialogPreviewFailed}</HelpText>
                                        // eslint-disable-next-line @next/next/no-img-element
                                        : <img src={previewSrc} alt='' onError={() => setPreviewFailed(true)} />}
                                </ImagePreview>
                            )}
                            {textField('alt', t.dialogAltLabel, t.dialogAltPlaceholder, t.dialogAltHelp)}
                        </>
                    )}

                    {values.type === 'video' && textField('src', t.dialogVideoUrlLabel, t.dialogVideoUrlPlaceholder)}

                    {values.type === 'html' && (
                        <FormControl>
                            <label htmlFor='asset-html'>{t.dialogHtmlLabel}</label>
                            <TextareaAutosize
                                id='asset-html'
                                minRows={8}
                                maxRows={16}
                                value={values.html}
                                placeholder={t.dialogHtmlPlaceholder}
                                onChange={(event) => setFieldValue('html', event.target.value)}
                                onBlur={() => formik.setFieldTouched('html')}
                                data-automationtestid='asset-html-textarea'
                            />
                            {errorFor('html') && <ErrorText>{errorFor('html')}</ErrorText>}
                        </FormControl>
                    )}
                </Fields>
            </WideDialog>
        );
    };

export default AssetDialog;
