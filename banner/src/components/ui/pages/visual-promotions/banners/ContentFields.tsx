import React from 'react';
import { useTranslation } from '@/store';
import { TextareaAutosize } from '@mui/material';
import { BannerContent, BannerContentType } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import { FormikErrors, FormikTouched, getIn } from 'formik';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import ContentAssetSource from '@/components/ui/pages/visual-promotions/banners/ContentAssetSource';
import { ErrorText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { BannerFormData } from '@/components/ui/pages/visual-promotions/banners/validation-schema';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/ImageTab.style';
import { FlexBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/VideoTab.style';
import { Container, FormContainer, Title } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerTypeSelector.style';

const TYPES: Array<BannerContentType> = ['html', 'image', 'video'];

// The campaign editor's banner type tabs and fields (BannerTypeSelector + HtmlTab/ImageTab/VideoTab), with the
// same copy, written against one content object (desktop or mobile) instead of a campaign content row. Above the
// fields, Choose from Assets fills them from the asset library; typing over the URL or HTML unlinks the asset.
const ContentFields: React.FC<
    {
        prefix: 'desktop' | 'mobile';
        values: BannerContent;
        errors: FormikErrors<BannerFormData>;
        touched: FormikTouched<BannerFormData>;
        setFieldValue: (_field: string, _value: any, _shouldValidate?: boolean) => Promise<void | FormikErrors<BannerFormData>>;
        setFieldTouched: (_field: string, _isTouched?: boolean, _shouldValidate?: boolean) => Promise<void | FormikErrors<BannerFormData>>;
    }
> = (
    {
        prefix,
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
        const { translations } = useTranslation();
        const t = translations.campaignEditor!;

        const errorFor = (field: keyof BannerContent): string | undefined => {
            const isTouched = getIn(touched, `${prefix}.${field}`);
            const error = getIn(errors, `${prefix}.${field}`);
            return isTouched && error ? error : undefined;
        };

        const textField = (
            field: keyof BannerContent,
            label: string,
            tooltip: string,
            placeholder: string
        ) => (
            <FormControl>
                <label htmlFor={`${prefix}-${field}`}>
                    {label}
                    <Tooltip title={tooltip}>
                        <Icons.InfoOutlined />
                    </Tooltip>
                </label>
                <TextField
                    id={`${prefix}-${field}`}
                    name={`${prefix}.${field}`}
                    size='small'
                    variant='outlined'
                    value={values[field]}
                    placeholder={placeholder}
                    error={Boolean(errorFor(field))}
                    helperText={errorFor(field)}
                    onChange={(e) => {
                        setFieldValue(`${prefix}.${field}`, e.target.value);
                        if (field === 'src' && values.assetId) setFieldValue(`${prefix}.assetId`, null);
                    }}
                    onBlur={() => setFieldTouched(`${prefix}.${field}`)}
                    data-automationtestid={`form-${prefix}-${field}-textfield`}
                />
            </FormControl>
        );

        return (
            <Container>
                {/* The library's own label: the Content card already says this is the banner. */}
                <Title>{translations.banners!.formTypeTitle}</Title>
                <Tabs
                    value={TYPES.indexOf(values.type)}
                    onChange={(_event: React.SyntheticEvent, index: number) => {
                        setFieldValue(`${prefix}.type`, TYPES[index]);
                        if (values.assetId) setFieldValue(`${prefix}.assetId`, null);
                    }}
                >
                    <Tab label={t.bannerTypeSelectorHTML} value={0} data-automationtestid={`form-${prefix}-type-html-tab`} />
                    <Tab label={t.bannerTypeSelectorImage} value={1} data-automationtestid={`form-${prefix}-type-image-tab`} />
                    <Tab label={t.bannerTypeSelectorVideo} value={2} data-automationtestid={`form-${prefix}-type-video-tab`} />
                </Tabs>
                <FormContainer>
                    <ContentAssetSource prefix={prefix} content={values} onChange={(next) => setFieldValue(prefix, next)} />
                    {values.type === 'html' && (
                        <FormControl>
                            <label htmlFor={`${prefix}-html`}>{t.bannerFormHTMLCustomTitle}</label>
                            <TextareaAutosize
                                id={`${prefix}-html`}
                                name={`${prefix}.html`}
                                minRows={8}
                                value={values.html}
                                placeholder={t.bannerFormHTMLCustomPlaceholder}
                                onChange={(e) => {
                                    setFieldValue(`${prefix}.html`, e.target.value);
                                    if (values.assetId) setFieldValue(`${prefix}.assetId`, null);
                                }}
                                onBlur={() => setFieldTouched(`${prefix}.html`)}
                                data-automationtestid={`form-${prefix}-html-textarea`}
                            />
                            {errorFor('html') && <ErrorText>{errorFor('html')}</ErrorText>}
                        </FormControl>
                    )}
                    {values.type === 'image' && (
                        <>
                            {textField('src', t.bannerFormUrlToImageLabel, t.bannerFormUrlToImageTooltip, t.bannerFormUrlToImagePlaceholder)}
                            {textField('href', t.bannerFormTargetUrlLabel, t.bannerFormTargetUrlTooltip, t.bannerFormTargetUrlPlaceholder)}
                            {textField('title', t.bannerFormTitleLabel, t.bannerFormTitleLabelTooltip, t.bannerFormTitlePlaceholder)}
                            {textField('alt', t.bannerFormAltTextLabel, t.bannerFormAltTooltip, t.bannerFormAltTextPlaceholder)}
                        </>
                    )}
                    {values.type === 'video' && (
                        <>
                            {textField('src', t.bannerFormVideoUrlTitle, t.bannerFormVideoTooltip, t.bannerFormVideoPlaceholder)}
                            {textField('title', t.bannerFormVideoTitle, t.bannerFormVideoTitleTooltip, t.bannerFormVideoTitlePlaceholder)}
                            <FlexBox>
                                {textField('width', t.bannerFormVideoWidth, t.bannerFormVideoWidthTooltip, t.bannerFormVideoWidthPlaceholder)}
                                {textField('height', t.bannerFormVideoHeight, t.bannerFormVideoHeightTooltip, t.bannerFormVideoHeightPlaceholder)}
                            </FlexBox>
                        </>
                    )}
                </FormContainer>
            </Container>
        );
    };

export default ContentFields;
