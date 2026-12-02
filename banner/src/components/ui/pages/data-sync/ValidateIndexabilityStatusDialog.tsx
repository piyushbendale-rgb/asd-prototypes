import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { toggleOpenValidateIndexabilityStatusDialogAction } from '@/store/data-sync-etl-info/action';
import { StepContainer, StepTile, TopStatus } from '@/components/ui/pages/data-sync/styles/ValidateIndexabilityStatusDialog.style';

const ValidateIndexabilityStatusDialog: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { validateIndexabilityStatus } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const activeCount = validateIndexabilityStatus.steps.filter(
        step => step.stepComplete
    ).length;

    return (
        <>
            {/* Dialog Action */}
            <Box data-dialog='body'>
                <Box>
                    {/* Summary */}
                    <TopStatus stepComplete={validateIndexabilityStatus.steps.every(step => step.stepComplete)}>
                        <b>{validateIndexabilityStatus.steps.every(step => step.stepComplete)
                            ? translations.dataSync?.validateIndexabilityStatusSuccess
                            : translations.dataSync?.validateIndexabilityStatusWarning}
                        </b> {translations.dataSync?.validateIndexabilityStatusMessage
                            ?.replace('__ACTIVECOUNT__', activeCount.toString())
                            ?.replace('__TOTALCOUNT__', validateIndexabilityStatus.steps.length.toString())}
                    </TopStatus>

                    <StepContainer>
                        {validateIndexabilityStatus.steps.map(step => (
                            <StepTile
                                key={step.stepNumber}
                                stepComplete={step.stepComplete}
                            >
                                <Box><Icons.Circle /></Box>
                                <Box>
                                    <Typography><Link href={step.stepLink} target='_blank'>{step.stepName}</Link></Typography>
                                    <Typography>{translations.dataSync?.[`validateIndexabilityStatus-${step.stepKey}`] ?? step.message}</Typography>
                                </Box>
                            </StepTile>
                        ))}
                    </StepContainer>
                </Box>
            </Box>
            {/* Dialog Action */}
            <Box data-dialog='action'>
                <Button
                    variant='contained'
                    onClick={() => appDispatch(toggleOpenValidateIndexabilityStatusDialogAction(false))}
                >
                    {translations.dataSync?.validateIndexabilityStatusDialogCloseText}
                </Button>
            </Box>
        </>
    );
};

export default ValidateIndexabilityStatusDialog;
