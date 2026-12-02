import React from 'react';
import { useTranslation } from '@/store';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ContentFields from '@/components/ui/pages/visual-promotions/banners/ContentFields';
import { Device, SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import { Card, CardHead, CardSubtitle, CardTitle } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';
import { HelpText, Section, SectionHead, SwitchRow } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';

// The banner and its optional mobile version. Working in a version switches the preview to it.
const ContentSection: React.FC<SectionProps & { onDeviceChange: (_device: Device) => void }> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        onDeviceChange
    }
) => {
    const { translations } = useTranslation();
    const t = translations.banners!;

    return (
        <Card>
            <CardHead>
                <CardTitle>{t.formContentTitle}</CardTitle>
                <CardSubtitle>{t.formContentSubtitle}</CardSubtitle>
            </CardHead>
            <Section sx={{ mt: 0, pt: 0, borderTop: 'none' }} onFocusCapture={() => onDeviceChange('desktop')}>
                <ContentFields
                    prefix='desktop'
                    values={values.desktop}
                    errors={errors}
                    touched={touched}
                    setFieldValue={setFieldValue}
                    setFieldTouched={setFieldTouched}
                />
            </Section>

            <Section onFocusCapture={() => onDeviceChange('mobile')}>
                <SectionHead>
                    <Typography>{t.formMobileTitle}</Typography>
                </SectionHead>
                <SwitchRow>
                    <Switch
                        label={t.formMobileSwitchLabel}
                        labelPlacement='end'
                        checked={values.hasMobile}
                        onChange={(_event, checked) => {
                            setFieldValue('hasMobile', checked);
                            onDeviceChange('mobile');
                        }}
                        data-automationtestid='form-mobile-switch'
                    />
                </SwitchRow>
                <HelpText>{values.hasMobile ? t.formMobileOnText : t.formMobileOffText}</HelpText>
                {values.hasMobile && (
                    <ContentFields
                        prefix='mobile'
                        values={values.mobile}
                        errors={errors}
                        touched={touched}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                    />
                )}
            </Section>
        </Card>
    );
};

export default ContentSection;
