import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { CustomTypeContainer, CustomTypeCard, StepTitle } from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/styles/CustomTypeStep.style';

const customTypes = [
    'static',
    'dynamic'
];

const CustomTypeStep: React.FC<{}> = () => {
    const { values, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();

    return (
        <>
            <StepTitle>
                {translations.recommendationProfiles!.profileTypeSelectDialogCustomType}
                {/* TODO: Add Help Desk article link on tooltip icon. */}
            </StepTitle>
            <CustomTypeContainer>
                {
                    customTypes.map(customType => (
                        <CustomTypeCard
                            key={customType}
                            selected={values.customType === customType}
                            onClick={() => setFieldValue('customType', customType)}
                        >
                            {translations.recommendationProfiles!['customType-' + customType]}
                            <Typography>
                                {translations.recommendationProfiles!['customTypeDescription-' + customType]}
                            </Typography>
                        </CustomTypeCard>
                    ))
                }
            </CustomTypeContainer>
        </>
    );
};

export default CustomTypeStep;
