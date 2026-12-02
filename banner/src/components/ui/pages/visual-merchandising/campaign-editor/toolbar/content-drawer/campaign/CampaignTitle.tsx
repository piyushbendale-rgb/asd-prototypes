import React from 'react';
import { useTranslation } from '@/store';
import { TextField } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ErrorMessage, FastField, FormikErrors, FormikHelpers, FormikTouched } from 'formik';
import { Title } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CampaignTitle.style';

const CampaignTitle: React.FC<
    {
        values: { title: string };
        errors: FormikErrors<{ title: string }>;
        touched: FormikTouched<{ title: string }>;
        handleChange: React.ChangeEventHandler<HTMLInputElement>;
        setFieldTouched: FormikHelpers<any>['setFieldTouched'];
    }
> = (
    {
        values,
        errors,
        touched,
        handleChange,
        setFieldTouched
    }
) => {
        const { translations } = useTranslation();

        return (
            <Title>
                <Typography>{translations.campaignEditor!.campaignTitleFormLabel}</Typography>
                <FastField
                    as={TextField}
                    size="small"
                    fullWidth
                    id="title"
                    name="title"
                    variant="outlined"
                    value={values.title}
                    onChange={handleChange}
                    onKeyDown={() => setFieldTouched('title')}
                    helperText={<ErrorMessage name="title" />}
                    error={Boolean(errors.title) && Boolean(touched.title)}
                    placeholder={translations.campaignEditor!.campaignTitleFormPlaceholder}
                />
            </Title>
        );
    };

export default CampaignTitle;
