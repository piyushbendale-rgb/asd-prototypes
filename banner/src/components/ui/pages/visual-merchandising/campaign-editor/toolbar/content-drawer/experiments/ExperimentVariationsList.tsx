import theme from '@/components/theme';
import React, { useState } from 'react';
import { Experiment } from '@/models/Experiment';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setCurrentCampaignIndexAction } from '@/store/campaign-editor/action';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeCampaignVariationAction, updateExperimentVariationAction } from '@/store/campaign-editor/experiment-action';
import { Label, VariationItem, VariationsContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ExperimentVariations';

const VariationsList: React.FC = () => {
    const { currentCampaignIndex, experimentLiveState, currentExperiment, slotSelectionState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const [editingVariationIndex, setEditingVariationIndex] = useState<number | null>(null);
    const [variationName, setVariationName] = useState('');
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const updateVariationName = () => {
        const existingVariation = currentExperiment?.variations[editingVariationIndex ?? 0];
        appDispatch(updateExperimentVariationAction(
            {
                ...existingVariation,
                name: variationName
            } as Experiment['variations'][0],
            editingVariationIndex ?? 0)
        );
        setEditingVariationIndex(null);
        setVariationName('');
    };

    const startEditingVariationName = (e: React.MouseEvent<HTMLButtonElement>, index: number) => {
        e.stopPropagation();
        setEditingVariationIndex(index);
        setVariationName(currentExperiment?.variations[index ?? 0].name ?? '');
    };

    const removeCampaignVariation = (e: React.MouseEvent<HTMLButtonElement>, index: number) => {
        e.stopPropagation();
        appDispatch(removeCampaignVariationAction(index));
    };

    return (
        <VariationsContainer>
            {
                currentExperiment?.variations.map((variation, index) => {
                    const isSelectedCampaign = currentCampaignIndex === index;
                    const isControl = index === 0;
                    return (
                        <VariationItem
                            key={index}
                            onClick={() => appDispatch(setCurrentCampaignIndexAction(index))}
                            active={isSelectedCampaign}
                            locked={['LIVE', 'EXPIRED'].includes(experimentLiveState) && isControl}
                        >
                            <Label>
                                <Icons.Circle sx={{ color: variation?.color ?? theme.palette.secondary.main }} />
                                {
                                    editingVariationIndex !== index ? (
                                        <Typography>
                                            {isControl
                                                ? translations.campaignEditor!.experimentVariationControlLabel
                                                : translations.campaignEditor!.experimentVariationLabel.replace('__variation_name__', variation.name ?? '')
                                            }
                                        </Typography>
                                    ) : (
                                        <TextField
                                            variant="outlined"
                                            size="small"
                                            fullWidth
                                            onClick={(e) => e.stopPropagation()}
                                            value={editingVariationIndex ? variationName : variation.name}
                                            onChange={(e) => setVariationName(e.target.value)}
                                        />
                                    )
                                }
                            </Label>
                            <Label>
                                {
                                    (
                                        experimentLiveState === 'UNSAVED'
                                        || experimentLiveState === 'PARTIAL'
                                        || experimentLiveState === 'DRAFT'
                                    )
                                    && !isControl
                                    && !slotSelectionState.mode
                                    && (
                                        editingVariationIndex === index ? (
                                            <>
                                                <IconButton
                                                    icon="CheckCircleOutlined"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateVariationName();
                                                    }}
                                                />
                                                <IconButton
                                                    icon="CancelOutlined"
                                                    onClick={() => setEditingVariationIndex(null)}
                                                />
                                            </>
                                        ) : (
                                            <>
                                                <IconButton
                                                    icon="EditOutlined"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        startEditingVariationName(e, index);
                                                    }}
                                                />
                                                {currentExperiment?.variations.length > 2
                                                    && (
                                                        experimentLiveState === 'UNSAVED'
                                                        || [0, undefined].includes(variation?.id)
                                                    )
                                                    && <IconButton
                                                        icon="RemoveCircleOutline"
                                                        onClick={(e) => removeCampaignVariation(e, index)}
                                                    />
                                                }
                                            </>
                                        )
                                    )
                                }
                                {isControl && <Icons.LockOutlined sx={{ m: '8px' }} />}
                            </Label>
                        </VariationItem>
                    );
                })}
        </VariationsContainer>
    );
};

export default VariationsList;
