import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { ProgressBar, ProgressLabel, ProgressStep, ProgressWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/styles/StepProgressHeader.style';

const StepProgressHeader: React.FC<
    {
        steps: string[];
        currentStep: string;
        onStepSelect: (_stepName: string) => void;
    }
> = (
    {
        steps,
        currentStep,
        onStepSelect
    }
) => {
        const { values, setFieldValue } = useFormikContext<FormData>();
        const { translations } = useTranslation();
        // Every step in the resolved path gets its own chip — always, regardless
        // of whether it has a short "X:" label — so back-navigation never depends
        // on translation content being present.
        const activeIndex = steps.indexOf(currentStep);

        const handleStepClick = (index: number, stepName: string) => {
            if (index >= activeIndex) return;

            steps.forEach((step, stepIndex) => {
                if (stepIndex > index) {
                    setFieldValue(step, '');
                }
            });

            onStepSelect(stepName);
        };

        return (
            <ProgressWrapper>
                {steps.map((step, index) => {
                    const selectedValue = values[step as keyof typeof values] as string;
                    const isClickable = index < activeIndex;
                    const isActive = index === activeIndex;
                    const isCompleted = index < activeIndex;
                    const label = selectedValue
                        ? translations.marketingAutomation![`stepHeaderSelectedOption-${selectedValue}`]
                        : translations.marketingAutomation![`stepProgressHeader-${step}`];
                    return (
                        <ProgressStep
                            key={step}
                            clickable={isClickable}
                            onClick={() => handleStepClick(index, step)}
                        >
                            <ProgressBar active={isActive} completed={isCompleted} />
                            <ProgressLabel active={isActive}>{label}</ProgressLabel>
                        </ProgressStep>
                    );
                })}
            </ProgressWrapper>
        );
    };

export default StepProgressHeader;
