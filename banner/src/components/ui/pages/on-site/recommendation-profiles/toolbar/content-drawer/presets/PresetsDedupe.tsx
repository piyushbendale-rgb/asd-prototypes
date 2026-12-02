import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { SwitchBorder } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/styles/PresetsDedupe.style';

const PresetsDedupe: React.FC = () => {
    const { values, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();

    return (
        <SwitchBorder>
            <Switch
                name="presets.dedupe"
                onChange={(event: any) => {
                    setFieldValue('presets.dedupe', event.target.checked);
                    setFieldTouched('presets.dedupe', true, false);
                }}
                checked={Boolean(values?.presets?.dedupe)}
            />
            <Box>
                <Typography>{translations.recommendationProfiles!.presetsDedupeTitle}</Typography>
                <Typography>{translations.recommendationProfiles!.presetsDedupeDescription}</Typography>
            </Box>
        </SwitchBorder>
    );
};

export default PresetsDedupe;
