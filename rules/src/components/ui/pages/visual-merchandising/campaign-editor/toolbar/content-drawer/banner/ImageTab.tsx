import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import { ErrorMessage, FormikHelpers, FormikValues } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/ImageTab.style';

const ImageTab: React.FC<
    {
        values: FormikValues;
        errors: FormikValues;
        touched: FormikValues;
        setFieldValue: FormikHelpers<Campaign['contents'][0]>['setFieldValue'];
        setFieldTouched: FormikHelpers<Campaign['contents'][0]>['setFieldTouched'];
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
        const { translations } = useTranslation();
        return (
            <div>
                <FormControl>
                    <label htmlFor="src">
                        {translations.campaignEditor!.bannerFormUrlToImageLabel}
                        <Tooltip title={translations.campaignEditor!.bannerFormUrlToImageTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        name="src"
                        size='small'
                        variant='outlined'
                        value={values.type === 'image' ? values.src : ''}
                        placeholder={translations.campaignEditor!.bannerFormUrlToImagePlaceholder}
                        error={touched?.src && Boolean(errors?.src ?? false)}
                        helperText={<ErrorMessage name={'src'} />}
                        onChange={(e) => setFieldValue('src', e.target.value)}
                        onKeyDown={() => setFieldTouched('src')}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="href">
                        {translations.campaignEditor!.bannerFormTargetUrlLabel}
                        <Tooltip title={translations.campaignEditor!.bannerFormTargetUrlTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        size="small"
                        placeholder={translations.campaignEditor!.bannerFormTargetUrlPlaceholder}
                        variant="outlined"
                        name="href"
                        value={values.type === 'image' ? values.href : ''}
                        error={touched?.href && Boolean(errors?.href ?? false)}
                        helperText={<ErrorMessage name={'href'} />}
                        onChange={(e) => setFieldValue('href', e.target.value)}
                        onKeyDown={() => setFieldTouched('href')}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="title">{translations.campaignEditor!.bannerFormTitleLabel}
                        <Tooltip title={translations.campaignEditor!.bannerFormTitleLabelTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        size='small'
                        placeholder={translations.campaignEditor!.bannerFormTitlePlaceholder}
                        variant='outlined'
                        name="title"
                        value={values.type === 'image' ? values.title : ''}
                        error={touched?.title && Boolean(errors?.title ?? false)}
                        helperText={<ErrorMessage name={'title'} />}
                        onChange={(e) => setFieldValue('title', e.target.value)}
                        onKeyDown={() => setFieldTouched('title')}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="alt">
                        {translations.campaignEditor!.bannerFormAltTextLabel}
                        <Tooltip title={translations.campaignEditor!.bannerFormAltTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        name="alt"
                        size='small'
                        variant='outlined'
                        value={values.type === 'image' ? values.alt : ''}
                        error={touched?.alt && Boolean(errors?.alt ?? false)}
                        helperText={<ErrorMessage name={'alt'} />}
                        placeholder={translations.campaignEditor!.bannerFormAltTextPlaceholder}
                        onChange={(e) => setFieldValue('alt', e.target.value)}
                        onKeyDown={() => setFieldTouched('alt')}
                    />
                </FormControl>
            </div>
        );
    };

export default ImageTab;
