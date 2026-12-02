import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import { ErrorMessage, FormikHelpers, FormikValues } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { FormControl, FlexBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/VideoTab.style';

const VideoTab: React.FC<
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
                        {translations.campaignEditor!.bannerFormVideoUrlTitle}
                        <Tooltip title={translations.campaignEditor!.bannerFormVideoTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip></label>
                    <TextField
                        name="src"
                        size='small'
                        variant='outlined'
                        error={touched?.src && Boolean(errors?.src ?? false)}
                        helperText={<ErrorMessage name={'src'} />}
                        value={values.type === 'video' ? values.src : ''}
                        placeholder={translations.campaignEditor!.bannerFormVideoPlaceholder}
                        onChange={(e) => setFieldValue('src', e.target.value)}
                        onKeyDown={() => setFieldTouched('src')}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="title">
                        {translations.campaignEditor!.bannerFormVideoTitle}
                        <Tooltip title={translations.campaignEditor!.bannerFormVideoTitleTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip></label>
                    <TextField
                        name="title"
                        size='small'
                        variant='outlined'
                        error={touched?.title && Boolean(errors?.title ?? false)}
                        helperText={<ErrorMessage name={'title'} />}
                        value={values.type === 'video' ? values.title : ''}
                        placeholder={translations.campaignEditor!.bannerFormVideoTitlePlaceholder}
                        onChange={(e) => setFieldValue('title', e.target.value)}
                        onKeyDown={() => setFieldTouched('title')}
                    />
                </FormControl>
                <FlexBox>
                    <FormControl>
                        <label htmlFor="width">
                            {translations.campaignEditor!.bannerFormVideoWidth}
                            <Tooltip title={translations.campaignEditor!.bannerFormVideoWidthTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip></label>
                        <TextField
                            size='small'
                            placeholder={translations.campaignEditor!.bannerFormVideoWidthPlaceholder}
                            variant='outlined'
                            name="width"
                            value={values.type === 'video' ? values.width : ''}
                            onChange={(e) => setFieldValue('width', e.target.value)}
                        />
                    </FormControl>
                    <FormControl>
                        <label htmlFor="height">
                            {translations.campaignEditor!.bannerFormVideoHeight}
                            <Tooltip title={translations.campaignEditor!.bannerFormVideoHeightTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip></label>
                        <TextField
                            size='small'
                            name="height"
                            variant='outlined'
                            value={values.type === 'video' ? values.height : ''}
                            placeholder={translations.campaignEditor!.bannerFormVideoHeightPlaceholder}
                            onChange={(e) => setFieldValue('height', e.target.value)}
                        />
                    </FormControl>
                </FlexBox>
            </div>
        );
    };

export default VideoTab;
