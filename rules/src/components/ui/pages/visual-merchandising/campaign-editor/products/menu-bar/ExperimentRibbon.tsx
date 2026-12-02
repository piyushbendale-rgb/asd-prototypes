import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { setCurrentCampaignIndexAction } from '@/store/campaign-editor/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Typography, VariantButton } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/ExperimentRibbon.style';

const ExperimentRibbon = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { currentCampaignIndex, currentExperiment, tabValidationState } = useAppSelector((state: RootState) => state.campaignEditorState);

    const hasChildError = (index: number) => {
        const childValidation = tabValidationState.childCampaigns[index];
        if (!childValidation) return false;
        return Object.values(childValidation).some(Boolean);
    };

    return (
        <Box sx={{ display: 'flex', gap: '8px', p: '10px 0' }}>
            {((currentExperiment?.variations || []).length > 1) && currentExperiment?.variations.map((variation, index) => {
                return (
                    <VariantButton
                        key={index}
                        variant='contained'
                        currentCampaignIndex={currentCampaignIndex === index}
                        variationColor={variation?.color}
                        hasError={index > 0 && hasChildError(index)}
                        endIcon={index === 0 && <Icons.LockOutlined />}
                        startIcon={
                            <Icons.CircleRounded
                                sx={{
                                    color: currentCampaignIndex === index
                                        ? theme.palette.primary.contrastText
                                        : variation?.color ?? theme.palette.secondary.main
                                }}
                            />}
                        onClick={() => appDispatch(setCurrentCampaignIndexAction(index))}
                    >
                        <Typography>
                            {
                                index === 0
                                    ? translations.campaignEditor!.experimentVariationControlLabel
                                    : translations.campaignEditor!.experimentVariationLabel.replace(
                                        '__variation_name__',
                                        variation?.name ?? ''
                                    )
                            }
                        </Typography>
                    </VariantButton>
                );
            })}
        </Box>
    );
};

export default ExperimentRibbon;
