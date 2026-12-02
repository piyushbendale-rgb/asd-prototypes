import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import { InputAdornment, TextField } from '@mui/material';
import NoData from '@/components/ui/common/no-data-box/Index';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { getCampaignConflictsAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { Action } from '@//components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import ErrorConflict from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ErrorConflict';
import { Container, SectionSubtitle, SectionTitle, ButtonContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/Location.style';

const LocationSection: React.FC<
    {
        handleOpenDialog: React.Dispatch<Action>,
    }
> = (
    {
        handleOpenDialog
    }
) => {
        const { translations } = useTranslation();
        const { parentCampaignEditorState, uiLockState, campaignConflicts } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();

        const triggerData = parentCampaignEditorState?.triggers[0]?.data;

        const getLocations = () => {
            if (!triggerData || !triggerData.locations) {
                return '';
            }

            const MAX_DISPLAY = 2;

            const formattedLocations = triggerData.locations.map(location => {
                const { subdivision, country } = location;
                // If subdivision is same as country, just show country name
                if (subdivision === country) {
                    return country;
                }
                // Otherwise show "subdivision, country"
                return `${subdivision}, ${country}`;
            });

            // Take only first MAX_DISPLAY locations to show and OR
            const displayedLocations = formattedLocations.slice(0, MAX_DISPLAY).join(translations.campaignEditor!.contextLocationSectionLocationOR);

            // Calculate how many locations are left beyond the max display count
            const remainingCount = triggerData.locations.length - MAX_DISPLAY;

            // Build the final display string
            const result = remainingCount > 0
                ? translations.campaignEditor!.contextLocationSectionLocationAndCount
                    .replace('__locationNames__', displayedLocations)
                    .replace('__locationCount__', remainingCount?.toString())
                : displayedLocations;

            return result;
        };

        const countries = getLocations();

        const handleRemoveTrigger = () => {
            const updatedTriggers = parentCampaignEditorState.triggers.map((trigger, i) => {
                if (i !== 0) return trigger;
                return {
                    ...trigger,
                    data: {
                        ...trigger.data,
                        locations: []
                    }
                };
            });

            appDispatch(setParentCampaignEditorFormStateAction('CONTEXT', { triggers: updatedTriggers }, true));
            appDispatch(getCampaignConflictsAction());
        };

        const matchedConflict = campaignConflicts?.conflictErrors?.find((currentConflict) => {
            const conflictLocations = currentConflict.triggerValue.locations;
            const parentLocations = triggerData.locations;

            return conflictLocations.some((conflictLoc) =>
                parentLocations.some(
                    (parentLoc) =>
                        parentLoc.subdivision === conflictLoc.subdivision
                        && parentLoc.country === conflictLoc.country
                )
            );
        });

        const isConflict = !!matchedConflict;

        return (
            <Container>
                <SectionTitle>{translations.campaignEditor!.contextSegmentLocationLabel}</SectionTitle>
                <SectionSubtitle>{translations.campaignEditor!.contextSegmentLocationDescription}</SectionSubtitle>

                {countries.length === 0 && <NoData text={'No Countries Selected'} />}

                {
                    countries.length > 0
                    && (
                        isConflict
                            ? (
                                <ErrorConflict
                                    conflictData={countries}
                                    onEdit={() => handleOpenDialog({ type: 'OPEN_LOCATION_DIALOG' })}
                                    onRemove={() => handleRemoveTrigger()}
                                    campaignId={matchedConflict.existingCampaignID}
                                    campaignName={matchedConflict.existingCampaignName}
                                    showRemove={parentCampaignEditorState.triggerType !== CampaignTriggerType.LOCATION}
                                />
                            ) : (
                                <TextField
                                    value={countries}
                                    size="small"
                                    placeholder={translations.campaignEditor!.contextSegmentFormPlaceholder}
                                    variant="outlined"
                                    fullWidth
                                    InputProps={{
                                        readOnly: true,
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <Icons.EditOutlined onClick={() => handleOpenDialog({ type: 'OPEN_LOCATION_DIALOG' })} sx={{ width: '16px', mr: '10px', fill: theme.palette.primary.main }} />
                                                {parentCampaignEditorState.triggerType !== CampaignTriggerType.LOCATION
                                                    && <Icons.RemoveCircleOutline onClick={() => handleRemoveTrigger()} sx={{ width: '16px', mr: '10px', fill: theme.palette.red.dark2 }} />
                                                }
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )
                    )
                }
                <ButtonContainer>
                    {
                        countries.length === 0
                        && <Button
                            size='small'
                            disabled={countries.length > 0}
                            startIcon={<Icons.Add />}
                            tabIndex={uiLockState[CampaignEditorSettingsTypes.CONTEXT] ? -1 : 0}
                            variant='outlined'
                            onClick={() => handleOpenDialog({ type: 'OPEN_LOCATION_DIALOG' })}
                        >
                            {translations.campaignEditor!.locationAddLocationButtonLabel}
                        </Button>
                    }
                </ButtonContainer>
            </Container>
        );
    };

export default LocationSection;
