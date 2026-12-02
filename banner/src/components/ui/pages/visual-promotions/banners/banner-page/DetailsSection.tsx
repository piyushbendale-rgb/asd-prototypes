import React from 'react';
import { getIn } from 'formik';
import { useTranslation } from '@/store';
import Radio from '@/components/ui/common/elements/input/Radio';
import TextField from '@/components/ui/common/elements/input/TextField';
import RadioGroup from '@/components/ui/common/elements/input/RadioGroup';
import ScheduleFields from '@/components/ui/pages/visual-promotions/banners/banner-page/ScheduleFields';
import PlacementSection from '@/components/ui/pages/visual-promotions/banners/banner-page/PlacementSection';
import { SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import { BannerFormStatus } from '@/components/ui/pages/visual-promotions/banners/validation-schema';
import { FormControl, HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { Card, CardHead, CardSubtitle, CardTitle, StatusOptions } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

const STATUSES: Array<BannerFormStatus> = ['draft', 'enabled', 'disabled'];

// What the banner is: its name and status (Draft, Enabled or Disabled), where it fits, then when it can show
// (schedule, optional).
const DetailsSection: React.FC<SectionProps> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const nameError = getIn(touched, 'name') && getIn(errors, 'name');

    return (
        <Card>
            <CardHead>
                <CardTitle>{t.formDetailsTitle}</CardTitle>
                <CardSubtitle>{t.formDetailsSubtitle}</CardSubtitle>
            </CardHead>
            <FormControl>
                <label htmlFor='bannerName'>{t.formNameLabel}</label>
                <TextField
                    id='bannerName'
                    name='name'
                    size='small'
                    fullWidth
                    variant='outlined'
                    value={values.name}
                    placeholder={t.formNamePlaceholder}
                    onChange={(event) => setFieldValue('name', event.target.value)}
                    onBlur={() => setFieldTouched('name')}
                    error={Boolean(nameError)}
                    helperText={nameError}
                    data-automationtestid='form-banner-name-textfield'
                />
                {!nameError && <HelpText sx={{ mt: '4px' }}>{t.formNameHelper}</HelpText>}
            </FormControl>

            {/* Status sits with the name: both say what this banner is, before where it goes. */}
            <FormControl sx={{ mt: '20px' }}>
                <label id='bannerStatusLabel'>{t.formStatusTitle}</label>
                <StatusOptions sx={{ mt: 0 }}>
                    <RadioGroup
                        row
                        name='status'
                        value={values.status}
                        aria-labelledby='bannerStatusLabel'
                        onChange={(_event, value) => setFieldValue('status', value as BannerFormStatus)}
                        data-automationtestid='form-status-radiogroup'
                    >
                        {STATUSES.map((status) => (
                            <Radio
                                key={status}
                                size='small'
                                value={status}
                                label={t[`formStatus-${status}`]}
                                data-automationtestid={`form-status-${status}`}
                            />
                        ))}
                    </RadioGroup>
                </StatusOptions>
                <HelpText>{t[`formStatus-${values.status}-help`]}</HelpText>
            </FormControl>

            <PlacementSection
                values={values}
                errors={errors}
                touched={touched}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
            />

            <ScheduleFields
                values={values}
                errors={errors}
                touched={touched}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
            />
        </Card>
    );
};

export default DetailsSection;
